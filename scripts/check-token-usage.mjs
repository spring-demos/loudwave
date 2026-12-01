import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["src/pages", "src/experiments"];
const hex = /#[0-9a-fA-F]{3,8}\b/;
const px = /\d+px\b/;
const problems = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(tsx?|css)$/.test(name)) {
      const text = readFileSync(path, "utf8");
      text.split("\n").forEach((line, index) => {
        if (hex.test(line) || px.test(line)) problems.push(`${path}:${index + 1}: ${line.trim()}`);
      });
    }
  }
}

for (const root of roots) walk(root);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
