import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';

// Web Crypto expects the authentication tag immediately after the ciphertext.
export function seal(html: string, password: string) {
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = pbkdf2Sync(password, salt, 210000, 32, 'sha256');
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const bytes = Buffer.concat([salt, iv, cipher.update(html, 'utf8'), cipher.final(), cipher.getAuthTag()]);
  return bytes.toString('base64');
}
