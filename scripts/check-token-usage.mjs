import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const roots = ["src/pages", "src/experiments", "src/app", "src/prototype"];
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
const interactive = /<(button|input|select|textarea)\b/;
const composition = [
  "src/design-system/organisms",
  "src/design-system/templates",
  "src/pages",
  "src/experiments",
  "src/app",
  "src/prototype",
];

function walkStories(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (path.endsWith("/atoms")) continue;
      walkStories(path);
      continue;
    }
    if (name.endsWith(".stories.tsx") && interactive.test(readFileSync(path, "utf8"))) {
      problems.push(`${path}: raw interactive element in a story`);
    }
  }
}

for (const root of composition) {
  const textWalk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) textWalk(path);
      else if (name.endsWith(".tsx") && interactive.test(readFileSync(path, "utf8"))) {
        problems.push(`${path}: raw interactive element outside atoms`);
      }
    }
  };
  textWalk(root);
}
walkStories("src/design-system");

// The running app is composed only from design-system components: no HTML elements, class names,
// inline styles or style sheets of its own.
const appRoots = ["src/app", "src/prototype"];

function checkComposition(path) {
  const source = ts.createSourceFile(path, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true);
  const report = (node, what) => {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
    problems.push(`${path}:${line + 1}: ${what} in the app; use a design-system component`);
  };
  const visit = (node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(source);
      if (/^[a-z]/.test(tag)) report(node, `<${tag}> element`);
    } else if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(source);
      if (name === "className" || name === "style") report(node, `${name} attribute`);
    } else if (ts.isImportDeclaration(node) && /\.css$/.test(node.moduleSpecifier.text)) {
      report(node, "style sheet import");
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

for (const root of appRoots) {
  const compositionWalk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) compositionWalk(path);
      else if (/\.tsx?$/.test(name)) checkComposition(path);
      else problems.push(`${path}: only TypeScript belongs in the app; styles live in the design system`);
    }
  };
  compositionWalk(root);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
