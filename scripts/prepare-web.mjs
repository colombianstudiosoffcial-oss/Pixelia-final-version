import { mkdir, copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const webDir = resolve(projectRoot, "www");

await mkdir(webDir, { recursive: true });

for (const file of ["index.html", "styles.css", "app.js", "pixelia-logo.png"]) {
  await copyFile(resolve(projectRoot, file), resolve(webDir, file));
}

console.log("Prepared the original Pixelia page and logo for Capacitor.");
