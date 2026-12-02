/** FNV-1a 32-bit hash of a string. */
export function fnv1a(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Hash of a whole game state. Two machines with the same state get the same number, so online
 * play can compare hashes to catch desyncs.
 */
export function hashState(state: unknown): number {
  return fnv1a(JSON.stringify(state));
}
