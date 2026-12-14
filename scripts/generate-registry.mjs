/**
 * Builds registry.json from components/ui, hooks, tokens, and theme templates.
 * Run: node scripts/generate-registry.mjs
 */
import {readdirSync, readFileSync, writeFileSync} from "node:fs";
import {basename, dirname, join} from "node:path";
import {fileURLToPath} from "node:url";



const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const NS = "@herocn";
const AUTHOR = "Sagar Kemble";
const HOMEPAGE = "https://herocn.sagarkemble.dev";
const REGISTRY_URL = `${HOMEPAGE}/r/{name}.json`;

const BUILTIN = new Set(["react", "react-dom", "next", "next/font", "next/image"]);

const TITLES = {
  "alert-dialog": "Alert Dialog",
  "aspect-ratio": "Aspect Ratio",
  "button-group": "Button Group",
  "code-block": "Code Block",
  "context-menu": "Context Menu",
  "dropdown-menu": "Dropdown Menu",
  "hover-card": "Hover Card",
  "input-group": "Input Group",
  "input-otp": "Input OTP",
  "message-scroller": "Message Scroller",
  "native-select": "Native Select",
  "navigation-menu": "Navigation Menu",
  "radio-group": "Radio Group",
  "scroll-area": "Scroll Area",
  "toggle-group": "Toggle Group",
  "use-mobile": "useIsMobile",
};

function titleCase(name) {
  return TITLES[name] ?? name.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join(" ");
}

function pkgName(specifier) {
  if (specifier.startsWith("@")) {
    const [scope, name] = specifier.split("/");
    return `${scope}/${name}`;
  }
  return specifier.split("/")[0];
}

function parseFile(absPath) {
  const src = readFileSync(absPath, "utf8");
  const deps = new Set();
  const registryDeps = new Set();
  const importRe = /from\s+["']([^"']+)["']/g;
  let m;
  while ((m = importRe.exec(src))) {
    const spec = m[1];
    if (spec.startsWith("@/components/ui/")) {
      registryDeps.add(`${NS}/${spec.replace("@/components/ui/", "")}`);
      continue;
    }
    if (spec === "@/hooks/use-mobile") {
      registryDeps.add(`${NS}/use-mobile`);
      continue;
    }
    if (spec === "@/lib/utils" || spec.startsWith("@/") || spec.startsWith(".") || spec.startsWith("next")) {
      continue;
    }
    const pkg = pkgName(spec);
    if (!BUILTIN.has(pkg) && pkg !== "react" && !spec.startsWith("node:")) {
      deps.add(pkg);
    }
  }
  return {deps: [...deps].sort(), registryDeps: [...registryDeps].sort()};
}

function uiItem(file) {
  const name = basename(file, ".tsx");
  const {deps, registryDeps} = parseFile(join(ROOT, "components/ui", file));
  const allRegistry = [`${NS}/style`, ...registryDeps.filter((d) => d !== `${NS}/style`)];
  return {
    name,
    type: "registry:ui",
    title: titleCase(name),
    description: `HeroUI-styled shadcn ${titleCase(name)} primitive. Tokens come from ${NS}/style.`,
    author: AUTHOR,
    categories: ["ui"],
    dependencies: deps,
    registryDependencies: allRegistry,
    files: [{path: `components/ui/${file}`, type: "registry:ui", target: `@ui/${file}`}],
  };
}

function templateItem(file, extraDeps = []) {
  const name = basename(file, ".tsx");
  const {deps, registryDeps} = parseFile(join(ROOT, "components/themes/templates", file));
  const needsShell = file !== "shell.tsx";
  return {
    name: `template-${name}`,
    type: "registry:block",
    title: `${titleCase(name)} template`,
    description: `Theme-builder preview of a ${titleCase(name)} app, built from ${NS} UI components.`,
    author: AUTHOR,
    categories: ["block", "template", name],
    dependencies: [...new Set([...deps, ...extraDeps])].sort(),
    registryDependencies: [`${NS}/style`, ...(needsShell ? [`${NS}/template-shell`] : []), ...registryDeps],
    files: [
      {
        path: `components/themes/templates/${file}`,
        type: "registry:component",
        target: `@components/herocn/${file}`,
      },
    ],
  };
}

const style = {
  name: "style",
  type: "registry:style",
  title: "HeroCN style",
  description:
    "HeroUI v3 tokens, radius scale, focus/invalid rings, and pressible motion for shadcn/ui (herocn). Install this first, or add any @herocn/ui item which depends on it.",
  author: AUTHOR,
  categories: ["style"],
  dependencies: ["cn", "class-variance-authority", "lucide-react", "@base-ui/react"],
  devDependencies: ["tw-animate-css"],
  docs: "herocn is MIT-licensed, © 2026 Maqed (github.com/Maqed/herocn). Keep that notice when redistributing. After install, ensure app/globals.css has @import \"tailwindcss\"; @import \"tw-animate-css\"; @import \"shadcn/tailwind.css\";",
  cssVars: Object.fromEntries(
    [[":root", "light"], [".dark", "dark"], ["@theme inline", "theme"]].map(([selector, name]) => {
      const reference = readFileSync(join(ROOT, "design-reference/styles/theme.css"), "utf8");
      const block = reference.slice(reference.indexOf(selector + " {")).split("\n}")[0];
      return [name, Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)]
        .map(([, token, value]) => [token, value.replace(/\s+/g, " ").trim()]))];
    }),
  ),
  css: {
    // shadcn init supplies the dark variant; duplicating it here emits invalid CSS.
    "@utility focus-ring": {
      "@apply": "ring-2 ring-ring ring-offset-2 ring-offset-background outline-none",
    },
    "@utility focus-field-ring": {
      "@apply": "ring-2 ring-ring ring-offset-0 outline-none",
    },
    "@utility invalid-field-ring": {
      "@apply": "outline-1 outline-destructive outline-solid",
    },
    "@utility invalid-field-ring-focus": {
      "@apply": "ring-2 outline-none ring-destructive ring-offset-0",
    },
    "@utility pressible": {
      transition: "transform 250ms ease, background-color 100ms var(--ease-out), box-shadow 100ms var(--ease-out)",
      "@apply": "transform-gpu motion-reduce:transition-none active:scale-[0.97] aria-expanded:scale-[0.97]",
    },
    "@keyframes skeleton": {
      "100%": {transform: "translateX(200%)"},
    },
    ".skeleton--shimmer": {
      "@apply": "relative overflow-hidden rtl:[--skeleton-animation-dir:reverse]",
    },
  },
};

const utils = {
  name: "utils",
  type: "registry:lib",
  title: "cn utils",
  description: "Re-exports cn from the cn package for @/lib/utils imports.",
  author: AUTHOR,
  dependencies: ["cn"],
  files: [{path: "lib/utils.ts", type: "registry:lib", target: "@lib/utils.ts"}],
};

const useMobile = {
  name: "use-mobile",
  type: "registry:hook",
  title: "useIsMobile",
  description: "Breakpoint hook used by Sidebar.",
  author: AUTHOR,
  files: [{path: "hooks/use-mobile.ts", type: "registry:hook", target: "@hooks/use-mobile.ts"}],
};

const themeProvider = {
  name: "theme-provider",
  type: "registry:component",
  title: "Theme provider",
  description: "next-themes provider with a D hotkey to toggle light/dark.",
  author: AUTHOR,
  dependencies: ["next-themes", "cn"],
  files: [
    {
      path: "components/theme-provider.tsx",
      type: "registry:component",
      target: "@components/theme-provider.tsx",
    },
  ],
};

const uiFiles = readdirSync(join(ROOT, "components/ui"))
  .filter((f) => f.endsWith(".tsx"))
  .sort();
const uiItems = uiFiles.map(uiItem);

const templates = [
  templateItem("shell.tsx"),
  templateItem("dashboard.tsx", ["recharts"]),
  templateItem("mail.tsx"),
  templateItem("chat.tsx"),
  templateItem("finances.tsx", ["recharts"]),
  templateItem("crm.tsx"),
];

const index = {
  name: "index",
  type: "registry:base",
  title: "HeroCN kit",
  description: "Installs the HeroCN style, utils, hook, and every UI primitive.",
  author: AUTHOR,
  categories: ["kit"],
  docs: `Add the registry first:\n\nnpx shadcn@latest registry add "${NS}=${REGISTRY_URL}"\n\nThen: npx shadcn@latest add ${NS}/index`,
  registryDependencies: [`${NS}/style`, `${NS}/utils`, `${NS}/use-mobile`, `${NS}/theme-provider`, ...uiItems.map((i) => `${NS}/${i.name}`)],
};

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "herocn",
  homepage: HOMEPAGE,
  items: [style, utils, useMobile, themeProvider, ...uiItems, ...templates, index],
};

writeFileSync(join(ROOT, "registry.json"), `${JSON.stringify(registry, null, 2)}\n`);
console.log(`Wrote registry.json with ${registry.items.length} items`);
