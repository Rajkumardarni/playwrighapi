import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);

console.log(__filename);

const __dirname = path.dirname(__filename);
console.log(__dirname);

const storage = path.resolve(__dirname, "../tests/raj.js");

fs.writeFile(storage);
console.log(storage);
