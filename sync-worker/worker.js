/**
 * Zero-Cost Cross-Device Sync Worker for UK Primary Learning Companion.
 * Backs GitHub Pages / PWA clients with strongly consistent Cloudflare D1 storage
 * keyed solely by client-hashed SHA-256 Family Sync Codes (never plaintext secrets).
 */

const MAX_BODY_BYTES = 524_288; // 512 KB cap protects free-tier Worker memory
const HASH_RE = /^[a-f0-9]{64}$/;

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '*';
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Sync-Key, If-Match',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function jsonResponse(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(request)
    }
  });
}

function logEvent(event, meta = {}) {
  console.log(JSON.stringify({ event, at: Date.now(), ...meta }));
}

function validateSyncKey(request) {
  const raw = (request.headers.get('X-Sync-Key') || '').trim().toLowerCase();
  return HASH_RE.test(raw) ? raw : null;
}

async function readBoundedText(request, maxBytes) {
  const lenHeader = Number(request.headers.get('Content-Length') || 0);
  if (lenHeader > maxBytes) {
    return { error: 'Payload too large (max 512 KB).', status: 413 };
  }
  if (!request.body) {
    return { error: 'Empty request body.', status: 400 };
  }
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        return { error: 'Payload exceeds 512 KB limit.', status: 413 };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { text: new TextDecoder().decode(combined), bytes: total };
}

export default {
  async fetch(request, env, _ctx) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (url.pathname === '/health' && request.method === 'GET') {
      return jsonResponse(request, { ok: true, service: 'uk-learning-sync' }, 200);
    }

    if (url.pathname !== '/v1/sync') {
      return jsonResponse(request, { error: 'Not found.' }, 404);
    }

    if (!env?.DB) {
      console.error(JSON.stringify({ event: 'missing_db_binding' }));
      return jsonResponse(request, { error: 'Sync database not configured.' }, 500);
    }

    const householdHash = validateSyncKey(request);
    if (!householdHash) {
      return jsonResponse(request, { error: 'Missing or malformed X-Sync-Key header.' }, 400);
    }

    if (request.method === 'GET') {
      const row = await env.DB.prepare(
        'SELECT revision, workspace_json, updated_at FROM household_sync WHERE household_hash = ?'
      ).bind(householdHash).first();

      if (!row) {
        logEvent('sync_get_miss', { status: 404 });
        return jsonResponse(request, { exists: false, revision: 0, workspace: null }, 404);
      }

      let parsedWorkspace = null;
      try {
        parsedWorkspace = JSON.parse(row.workspace_json);
      } catch {
        return jsonResponse(request, { error: 'Stored household data is corrupted.' }, 500);
      }

      logEvent('sync_get_hit', { status: 200, revision: row.revision });
      return jsonResponse(request, {
        exists: true,
        revision: row.revision,
        updatedAt: row.updated_at,
        workspace: parsedWorkspace
      }, 200);
    }

    if (request.method === 'PUT') {
      const bodyRead = await readBoundedText(request, MAX_BODY_BYTES);
      if (bodyRead.error) {
        return jsonResponse(request, { error: bodyRead.error }, bodyRead.status);
      }

      let body = null;
      try {
        body = JSON.parse(bodyRead.text);
      } catch {
        return jsonResponse(request, { error: 'Invalid JSON request body.' }, 400);
      }

      const workspace = body?.workspace;
      if (!workspace || typeof workspace !== 'object' || !Array.isArray(workspace.profiles) || workspace.profiles.length === 0) {
        return jsonResponse(request, { error: 'Invalid workspace payload.' }, 400);
      }

      const ifMatchRaw = request.headers.get('If-Match');
      const expectedRev = ifMatchRaw !== null
        ? Number(ifMatchRaw)
        : (body.expectedRevision !== undefined ? Number(body.expectedRevision) : undefined);

      const now = Date.now();
      const serialized = JSON.stringify(workspace);
      const existing = await env.DB.prepare(
        'SELECT revision, workspace_json, updated_at FROM household_sync WHERE household_hash = ?'
      ).bind(householdHash).first();

      if (!existing) {
        if (expectedRev !== undefined && expectedRev > 0) {
          return jsonResponse(request, { conflict: true, exists: false, revision: 0, workspace: null }, 409);
        }
        try {
          await env.DB.prepare(
            'INSERT INTO household_sync (household_hash, revision, workspace_json, updated_at) VALUES (?, 1, ?, ?)'
          ).bind(householdHash, serialized, now).run();
          logEvent('sync_put_create', { status: 201, revision: 1, bytes: bodyRead.bytes });
          return jsonResponse(request, { ok: true, revision: 1, updatedAt: now }, 201);
        } catch {
          // Concurrent insert race — fetch and report 409 so client merges seamlessly
          const raced = await env.DB.prepare(
            'SELECT revision, workspace_json, updated_at FROM household_sync WHERE household_hash = ?'
          ).bind(householdHash).first();
          if (raced) {
            return jsonResponse(request, {
              conflict: true,
              exists: true,
              revision: raced.revision,
              updatedAt: raced.updated_at,
              workspace: JSON.parse(raced.workspace_json)
            }, 409);
          }
          return jsonResponse(request, { error: 'Could not save workspace.' }, 500);
        }
      }

      if (expectedRev !== undefined && Number(expectedRev) !== Number(existing.revision)) {
        logEvent('sync_put_conflict', { status: 409, serverRev: existing.revision, expectedRev });
        return jsonResponse(request, {
          conflict: true,
          exists: true,
          revision: existing.revision,
          updatedAt: existing.updated_at,
          workspace: JSON.parse(existing.workspace_json)
        }, 409);
      }

      const nextRev = Number(existing.revision) + 1;
      const updateRes = await env.DB.prepare(
        'UPDATE household_sync SET workspace_json = ?, revision = ?, updated_at = ? WHERE household_hash = ? AND revision = ?'
      ).bind(serialized, nextRev, now, householdHash, existing.revision).run();

      if (!updateRes?.meta?.changes) {
        const latest = await env.DB.prepare(
          'SELECT revision, workspace_json, updated_at FROM household_sync WHERE household_hash = ?'
        ).bind(householdHash).first();
        return jsonResponse(request, {
          conflict: true,
          exists: Boolean(latest),
          revision: latest ? latest.revision : 0,
          updatedAt: latest ? latest.updated_at : now,
          workspace: latest ? JSON.parse(latest.workspace_json) : null
        }, 409);
      }

      logEvent('sync_put_update', { status: 200, revision: nextRev, bytes: bodyRead.bytes });
      return jsonResponse(request, { ok: true, revision: nextRev, updatedAt: now }, 200);
    }

    if (request.method === 'DELETE') {
      await env.DB.prepare('DELETE FROM household_sync WHERE household_hash = ?').bind(householdHash).run();
      logEvent('sync_delete', { status: 200 });
      return jsonResponse(request, { ok: true, deleted: true }, 200);
    }

    return jsonResponse(request, { error: 'Method not allowed.' }, 405);
  }
};
