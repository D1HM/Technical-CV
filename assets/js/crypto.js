/**
 * CV Vault Cryptography & Pure-JS ZIP Utilities
 * - Envelope Encryption using Web Crypto API (AES-256-GCM + PBKDF2-HMAC-SHA256)
 * - Format CVLT1 (Password-protected manifest):
 *     [5B magic "CVLT1"][1B flags=1][4B iterations BE][16B salt][12B iv][ciphertext + 16B GCM tag]
 * - Format CVLT2 (Master-key-protected file):
 *     [5B magic "CVLT2"][1B flags=2][12B iv][ciphertext + 16B GCM tag]
 */

const MAGIC_V1 = new Uint8Array([0x43, 0x56, 0x4c, 0x54, 0x31]); // "CVLT1"
const MAGIC_V2 = new Uint8Array([0x43, 0x56, 0x4c, 0x54, 0x32]); // "CVLT2"
export const DEFAULT_PBKDF2_ITERATIONS = 600000;

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function assertSubtleCrypto() {
  if (!globalThis.crypto || !globalThis.crypto.subtle) {
    throw new Error("Web Crypto API is unavailable. Please open this page over HTTPS or localhost.");
  }
}

function bytesEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function base64ToBytes(b64) {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function generateMasterKeyBytes() {
  assertSubtleCrypto();
  return crypto.getRandomValues(new Uint8Array(32)); // 256-bit random AES key
}

async function deriveAesKeyFromPassword(password, salt, iterations, usages) {
  assertSubtleCrypto();
  const baseKey = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256"
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    usages
  );
}

export async function encryptWithPassword(plainBytes, password, iterations = DEFAULT_PBKDF2_ITERATIONS) {
  assertSubtleCrypto();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKeyFromPassword(password, salt, iterations, ["encrypt"]);

  const cipherBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    plainBytes
  );
  const cipherBytes = new Uint8Array(cipherBuffer);

  // Header: 5 (magic) + 1 (flags) + 4 (iterations) + 16 (salt) + 12 (iv) = 38 bytes
  const output = new Uint8Array(38 + cipherBytes.length);
  const view = new DataView(output.buffer);
  output.set(MAGIC_V1, 0);
  output[5] = 0x01;
  view.setUint32(6, iterations, false);
  output.set(salt, 10);
  output.set(iv, 26);
  output.set(cipherBytes, 38);
  return output;
}

export async function decryptWithPassword(encryptedBuffer, password) {
  assertSubtleCrypto();
  const data = encryptedBuffer instanceof Uint8Array
    ? encryptedBuffer
    : new Uint8Array(encryptedBuffer);

  if (data.length < 38 + 16 || !bytesEqual(data.subarray(0, 5), MAGIC_V1)) {
    throw new Error("INVALID_FORMAT");
  }

  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const iterations = view.getUint32(6, false);
  const salt = data.subarray(10, 26);
  const iv = data.subarray(26, 38);
  const ciphertext = data.subarray(38);

  if (iterations < 100000 || iterations > 5000000) {
    throw new Error("INVALID_FORMAT");
  }

  const key = await deriveAesKeyFromPassword(password, salt, iterations, ["decrypt"]);
  try {
    const plainBuffer = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      ciphertext
    );
    return new Uint8Array(plainBuffer);
  } catch {
    throw new Error("WRONG_PASSWORD");
  }
}

export async function encryptWithRawKey(plainBytes, rawKeyBytes) {
  assertSubtleCrypto();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey(
    "raw",
    rawKeyBytes,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"]
  );
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    plainBytes
  );
  const cipherBytes = new Uint8Array(cipherBuffer);

  // Header: 5 (magic) + 1 (flags) + 12 (iv) = 18 bytes
  const output = new Uint8Array(18 + cipherBytes.length);
  output.set(MAGIC_V2, 0);
  output[5] = 0x02;
  output.set(iv, 6);
  output.set(cipherBytes, 18);
  return output;
}

export async function decryptWithRawKey(encryptedBuffer, rawKeyBytes) {
  assertSubtleCrypto();
  const data = encryptedBuffer instanceof Uint8Array
    ? encryptedBuffer
    : new Uint8Array(encryptedBuffer);

  if (data.length < 18 + 16 || !bytesEqual(data.subarray(0, 5), MAGIC_V2)) {
    throw new Error("INVALID_FORMAT");
  }

  const iv = data.subarray(6, 18);
  const ciphertext = data.subarray(18);
  const key = await crypto.subtle.importKey(
    "raw",
    rawKeyBytes,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
  try {
    const plainBuffer = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      ciphertext
    );
    return new Uint8Array(plainBuffer);
  } catch {
    throw new Error("DECRYPT_FAILED");
  }
}

export async function encryptJsonManifest(manifestObject, password, iterations = DEFAULT_PBKDF2_ITERATIONS) {
  const bytes = textEncoder.encode(JSON.stringify(manifestObject));
  return encryptWithPassword(bytes, password, iterations);
}

export async function decryptJsonManifest(encryptedBuffer, password) {
  const bytes = await decryptWithPassword(encryptedBuffer, password);
  return JSON.parse(textDecoder.decode(bytes));
}

/**
 * Minimal Pure-JS ZIP Builder (STORE mode - no external libraries required)
 * entries: Array<{ name: string, data: Uint8Array }>
 */
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export function createZipBlob(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  const now = new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

  for (const entry of entries) {
    const nameBytes = textEncoder.encode(entry.name);
    const data = entry.data instanceof Uint8Array ? entry.data : new Uint8Array(entry.data);
    const checksum = crc32(data);

    // Local file header (30 bytes + name)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);        // version needed
    lv.setUint16(6, 0x0800, true);    // UTF-8 filename flag
    lv.setUint16(8, 0, true);         // method: STORE
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, data);

    // Central directory header (46 bytes + name)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);    // UTF-8 filename flag
    cv.setUint16(10, 0, true);        // STORE
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + data.length;
  }

  const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
}
