import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = resolve(here, "owl.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputImage = resolve(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(sourceImage, outputImage);
