// Build the deployed site from src/: minify JS and CSS, strip comments.
// Usage: npm run build   (writes index.html and assets/{css,js} at the repo root)
// Fonts, images and icons are not processed: they live only at the root.
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const SRC = path.join(__dirname, "src");
const OUT = __dirname;

const read = (rel) => fs.readFileSync(path.join(SRC, rel), "utf8");
function write(rel, text) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  console.log(`  ${rel.padEnd(22)} ${text.length} bytes`);
}

const minify = (code, loader) =>
  esbuild.transformSync(code, { loader, minify: true, legalComments: "none", target: "es2017" }).code.trim();

function minifyHtml(html) {
  return html
    // Inline scripts: minify JS; JSON-LD: re-serialise compactly
    .replace(/<script>([\s\S]*?)<\/script>/g, (_, js) => `<script>${minify(js, "js")}</script>`)
    .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,
      (_, open, json, close) => open + JSON.stringify(JSON.parse(json)) + close)
    .replace(/<!--[\s\S]*?-->/g, "")    // HTML comments (incl. commented-out markup)
    .replace(/^[ \t]+/gm, "")           // indentation
    .replace(/\n{2,}/g, "\n")           // blank lines
    .trim() + "\n";
}

console.log("Building site from src/");
write("assets/js/site.js", minify(read("assets/js/site.js"), "js") + "\n");
write("assets/css/site.css", minify(read("assets/css/site.css"), "css") + "\n");
write("index.html", minifyHtml(read("index.html")));
