// Bakes the rendered page and <head> tags into dist/index.html so crawlers and
// first paint get full HTML without running JavaScript. Runs after both builds.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const templatePath = `${root}dist/index.html`;
const serverEntry = pathToFileURL(`${root}dist-ssr/entry-server.js`).href;

const { render, renderHeadTags } = await import(serverEntry);
const template = await readFile(templatePath, "utf8");

if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("index.html is missing the <!--app-head--> or <!--app-html--> placeholder");
}

const html = template
  .replace("<!--app-head-->", renderHeadTags())
  .replace("<!--app-html-->", render());

await writeFile(templatePath, html);
await rm(`${root}dist-ssr`, { recursive: true, force: true });
console.log("Prerendered dist/index.html");
