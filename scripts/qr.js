// @ts-check
// Makes the QR images for the member IDs in the folder qr/. Run: npm run qr
// Print a QR at 20 mm or larger, dark on white, and keep its white border.

import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { createServer } from 'vite';

const siteUrl = (process.env.SITE_URL ?? 'https://devguild-asu.github.io/DevGuild-Website').replace(/\/+$/, '');
const out = new URL('../qr/', import.meta.url);

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { MEMBERS } = await vite.ssrLoadModule('/src/data/members.js');
await vite.close();

await rm(out, { recursive: true, force: true });
await mkdir(new URL('png/', out), { recursive: true });
await mkdir(new URL('svg/', out), { recursive: true });

const options = /** @type {const} */ ({ errorCorrectionLevel: 'M', margin: 4 });
for (const { code, id } of MEMBERS) {
  const link = `${siteUrl}/m/${code}/`;
  await QRCode.toFile(fileURLToPath(new URL(`png/${code}-${id}.png`, out)), link, { ...options, width: 1230 });
  await writeFile(new URL(`svg/${code}-${id}.svg`, out), await QRCode.toString(link, { ...options, type: 'svg' }));
}
console.log(`Made ${MEMBERS.length} QR codes for ${siteUrl}`);
