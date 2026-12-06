#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const svg = fs.readFileSync(path.join(root, 'src/app/icon.svg'));

fs.mkdirSync(path.join(root, 'public/icons'), {recursive: true});

await sharp(svg).resize(180, 180).png().toFile(path.join(root, 'src/app/apple-icon.png'));
await sharp(svg).resize(192, 192).png().toFile(path.join(root, 'public/icons/icon-192.png'));
await sharp(svg).resize(512, 512).png().toFile(path.join(root, 'public/icons/icon-512.png'));

// Build valid ICO containing 32x32 PNG
const png32 = await sharp(svg).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);

const dirEntry = Buffer.alloc(16);
dirEntry.writeUInt8(32, 0);
dirEntry.writeUInt8(32, 1);
dirEntry.writeUInt8(0, 2);
dirEntry.writeUInt8(0, 3);
dirEntry.writeUInt16LE(1, 4);
dirEntry.writeUInt16LE(32, 6);
dirEntry.writeUInt32LE(png32.length, 8);
dirEntry.writeUInt32LE(22, 12);

fs.writeFileSync(path.join(root, 'src/app/favicon.ico'), Buffer.concat([header, dirEntry, png32]));
console.log('Generated apple-icon.png, favicon.ico, icon-192.png, icon-512.png');
