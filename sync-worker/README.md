# Family Sync Worker (Cloudflare Workers + D1)

Lightweight serverless sync backend powering cross-device progress & paused-session resume for the static GitHub Pages frontend.

- **Worker Endpoint**: `https://uk-learning-sync.samueltvsub.workers.dev`
- **Database**: Cloudflare D1 (`uk-learning-sync-db`) using [`schema.sql`](schema.sql)
- **Privacy & Security**:
  - Family Sync Codes (e.g. `OWL-7K4M-9P2X-3W8Q`) are hashed client-side via SHA-256 into `X-Sync-Key` before leaving the device.
  - Zero emails, passwords, or PII are required or logged.
  - Optimistic concurrency (`revision` + `If-Match`) prevents silent overwrites across concurrent sibling devices (`409` returns latest server state so the client merges per-profile progress safely).
- **Free Tier Headroom (£0/month)**:
  - Cloudflare Workers Free + D1 Free allows 100,000 requests/day & 100,000 D1 row writes / 5,000,000 row reads/day.
