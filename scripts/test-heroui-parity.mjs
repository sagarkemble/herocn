import assert from "node:assert/strict";
import {readFileSync, readdirSync} from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const reference = read("design-reference/styles/theme.css");
const adapted = reference.replace('--font-sans: "Inter", sans-serif;', '--font-heading: var(--font-sans);\n\t--font-sans: var(--font-sans);');
assert.ok(read("app/globals.css").startsWith(adapted), "Shared stylesheet must match the design reference (with next/font adaptation)");
const style = JSON.parse(read("public/r/style.json"));
for (const [selector, name] of [[":root", "light"], [".dark", "dark"], ["@theme inline", "theme"]]) {
  const block = reference.slice(reference.indexOf(selector + " {" )).split("\n}")[0];
  for (const [, token, value] of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    assert.equal(style.cssVars[name][token], value.replace(/\s+/g, " ").trim(), `Registry ${name}: ${token}`);
  }
}
const catalog = JSON.parse(read("public/r/registry.json"));
const names = readdirSync(new URL("../design-reference/components", import.meta.url));
for (const name of names) {
  const path = `components/ui/${name}.tsx`;
  assert.equal(read(path), read(`design-reference/components/${name}/source.tsx`), `${name} differs from design reference`);
  const item = JSON.parse(read(`public/r/${name}.json`));
  assert.equal(item.files.find((file) => file.path === path).content, read(path), `${name} registry payload`);
  assert.ok(item.registryDependencies.includes("@herocn/style"), name);
  assert.ok(catalog.items.some((candidate) => candidate.name === name), name);
}
assert.equal(style.css["@utility pressible"].transition, "transform 250ms ease, background-color 100ms var(--ease-out), box-shadow 100ms var(--ease-out)");
console.log(`All ${names.length} components, shared styles, and registry payloads match the design reference.`);
