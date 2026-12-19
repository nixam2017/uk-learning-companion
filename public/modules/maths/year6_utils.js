function randInt(min, max, rng = Math.random) {
  return Math.floor(rng() * (max - min + 1)) + min;
}
function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}
function uid(rng = Math.random) {
  return "y6_" + Math.floor(rng() * 1e9).toString(36);
}
function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}
export { randInt, pick, uid, gcd };
