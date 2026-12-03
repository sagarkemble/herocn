import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {heroTheme, heroLight, heroDark} from "./heroui-parity-theme.mjs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const css = read("app/globals.css");
const style = JSON.parse(read("public/r/style.json"));
for (const [selector, name, expected] of [
  ["@theme inline", "theme", heroTheme],
  [":root", "light", heroLight],
  [".dark", "dark", heroDark],
]) {
  const start = css.indexOf(selector + " {");
  assert.notEqual(start, -1, selector);
  const end = css.indexOf("\n}", start);
  const block = css.slice(start, end);
  for (const [token, value] of Object.entries(expected)) {
    assert.ok(block.includes(`--${token}: ${value};`), `${selector}: ${token}`);
    assert.equal(style.cssVars[name][token], value, `Registry ${name}: ${token}`);
  }
}

const catalog = JSON.parse(read("public/r/registry.json"));
const docs = JSON.parse(read("components/docs/data.json"));
const names = ["alert-dialog", "button", "card", "close-button", "dialog", "input", "select", "tabs"];
for (const name of names) {
  const path = `components/ui/${name}.tsx`;
  const item = JSON.parse(read(`public/r/${name}.json`));
  assert.equal(item.files.find((file) => file.path === path).content, read(path), name);
  assert.ok(item.registryDependencies.includes("@herocn/style"), name);
  assert.ok(catalog.items.some((candidate) => candidate.name === name), name);
  assert.ok(docs.pages.some((page) => page.slug === name), name);
}
const dialog = JSON.parse(read("public/r/dialog.json"));
assert.ok(dialog.registryDependencies.includes("@herocn/close-button"));
console.log("App and registry tokens match; eight component payloads and doc routes are in sync.");
