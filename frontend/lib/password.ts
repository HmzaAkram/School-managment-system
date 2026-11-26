/**
 * A random first password for a new account, easy to read out or write down
 * (no 0/O, 1/l/I). Every account gets its own: a shared default password would
 * let anyone log in as any student or teacher.
 */
export function generatePassword(length = 10): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}
