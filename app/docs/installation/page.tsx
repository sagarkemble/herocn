import Link from "next/link"

import {
  DocsH1,
  DocsH2,
  DocsH3,
  DocsLead,
  DocsP,
} from "@/components/docs/article"
import { CommandBox } from "@/components/docs/command-box"
import type { TocItem } from "@/components/docs/data"
import { DocsShell } from "@/components/docs/shell"
import { DocsToc } from "@/components/docs/toc"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { buttonVariants } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockActions,
} from "@/components/ui/code-block"
import { HEROCN_NS, HEROCN_REGISTRY_TEMPLATE } from "@/lib/registry-public"

export const metadata = {
  title: "Installation - herocn docs",
  description:
    "Create a Next.js app, initialize shadcn with Base UI, and install herocn components from the registry.",
}

const toc: TocItem[] = [
  { id: "create", title: "1. Create a Next.js project", depth: 2 },
  { id: "initialize", title: "2. Initialize shadcn", depth: 2 },
  { id: "register", title: "3. Register herocn", depth: 2 },
  { id: "add", title: "4. Add components", depth: 2 },
  { id: "radix", title: "Radix or customized components", depth: 2 },
  { id: "discover", title: "Browse the registry", depth: 2 },
]

const componentsJson = `{
  "registries": {
    "${HEROCN_NS}": "${HEROCN_REGISTRY_TEMPLATE}"
  }
}`

export default function DocsInstallationPage() {
  return (
    <DocsShell toc={<DocsToc items={toc} />}>
      <section className="mb-6 flex flex-col gap-3">
        <DocsH1>Installation</DocsH1>
        <DocsLead>
          Start with a new Next.js project, or skip to{" "}
          <Link
            href="#already-using-shadcn"
            className="text-foreground underline-offset-4 hover:underline"
          >
            Already using shadcn
          </Link>{" "}
          if your app is set up. The registry installs herocn component source
          files into your project.
        </DocsLead>
      </section>

      <DocsH2 id="create">1. Create a Next.js project</DocsH2>
      <div className="mb-4">
        <CommandBox kind="create" />
      </div>
      <DocsP>
        When prompted, choose TypeScript, Tailwind CSS, and the App Router.
      </DocsP>

      <DocsH2 id="initialize">2. Initialize shadcn</DocsH2>
      <div className="mb-4">
        <CommandBox kind="init" />
      </div>
      <DocsP>
        This sets up shadcn with Base UI and the nova style. Check that{" "}
        <code className="font-mono text-foreground">components.json</code>{" "}
        contains{" "}
        <code className="font-mono text-foreground">
          &quot;style&quot;: &quot;base-nova&quot;
        </code>
        .
      </DocsP>
      <Alert className="mb-6">
        <AlertTitle>The registry requires Base UI</AlertTitle>
        <AlertDescription>
          herocn registry components use Base UI primitives and Tailwind CSS v4.
          If your app uses Radix, use the restyle skill below instead of
          replacing your components with registry files.
        </AlertDescription>
      </Alert>
      <DocsH3 id="already-using-shadcn">Already using shadcn?</DocsH3>
      <DocsP>
        If your project already uses Tailwind CSS v4 and{" "}
        <code className="font-mono text-foreground">base-nova</code>, start at
        step 3. If you have edited files in{" "}
        <code className="font-mono text-foreground">components/ui</code>, read{" "}
        <Link
          href="#radix"
          className="text-foreground underline-offset-4 hover:underline"
        >
          Radix or customized components
        </Link>{" "}
        before adding registry components: matching files can be overwritten.
      </DocsP>

      <DocsH2 id="register">3. Register herocn</DocsH2>
      <DocsP>
        From your project directory, run this once to add the{" "}
        <code className="font-mono text-foreground">@herocn</code> namespace to{" "}
        <code className="font-mono text-foreground">components.json</code>.
      </DocsP>
      <CommandBox kind="registry" />
      <DocsH3 id="components-json">Or edit components.json</DocsH3>
      <DocsP>
        Merge this registry entry into your existing file rather than replacing
        the rest of its configuration.
      </DocsP>
      <CodeBlock className="mb-6">
        <CodeBlockActions>
          <CodeBlockCopyButton value={componentsJson} />
        </CodeBlockActions>
        <CodeBlockContent>{componentsJson}</CodeBlockContent>
      </CodeBlock>
      <DocsP>
        The <code className="font-mono text-foreground">{"{name}"}</code>{" "}
        placeholder is required in the template. It lets{" "}
        <code className="font-mono text-foreground">{HEROCN_NS}/button</code>{" "}
        resolve to{" "}
        <code className="font-mono text-foreground">/r/button.json</code>.
      </DocsP>

      <DocsH2 id="add">4. Add components</DocsH2>
      <DocsP>
        Start with one component, or add the full kit. The first UI item also
        installs{" "}
        <code className="font-mono text-foreground">{HEROCN_NS}/style</code>{" "}
        with the shared design tokens, press motion, and focus rings.
      </DocsP>
      <DocsH3 id="add-button">One primitive</DocsH3>
      <CommandBox kind="add" slug="button" />
      <DocsH3 id="add-index">Full kit</DocsH3>
      <CommandBox kind="add" slug="index" />
      <DocsP>
        After installation, import components from your project as usual:
      </DocsP>
      <CodeBlock className="mb-6">
        <CodeBlockActions>
          <CodeBlockCopyButton
            value={`import { Button } from "@/components/ui/button"`}
          />
        </CodeBlockActions>
        <CodeBlockContent>{`import { Button } from "@/components/ui/button"`}</CodeBlockContent>
      </CodeBlock>
      <Alert className="mb-6">
        <AlertTitle>Always prefix @herocn/</AlertTitle>
        <AlertDescription>
          Bare names like <code className="font-mono">button</code> install the
          standard shadcn component. Use{" "}
          <code className="font-mono">{HEROCN_NS}/button</code> for herocn.
          Registry installation can overwrite matching files in{" "}
          <code className="font-mono">components/ui</code>.
        </AlertDescription>
      </Alert>

      <DocsH2 id="radix">Radix or customized components</DocsH2>
      <DocsP>
        If your app uses Radix, or you need to keep edits you have made to{" "}
        <code className="font-mono text-foreground">components/ui</code>, use
        the restyle skill. It applies the herocn look to your existing
        components while keeping their primitive library, props, and exports.
      </DocsP>
      <div className="mb-4"><CommandBox kind="skills" slug="shadcn-to-heroui" /></div>
      <p className="mb-6">
        <Link
          href="/docs/skills/shadcn-to-heroui"
          className={buttonVariants({ variant: "tertiary" })}
        >
          Restyle shadcn components
        </Link>
      </p>

      <DocsH2 id="discover">Browse the registry</DocsH2>
      <DocsP>
        Browse the{" "}
        <Link
          href="/registry"
          className="text-foreground underline-offset-4 hover:underline"
        >
          component catalog
        </Link>{" "}
        to choose what to add next. The shadcn CLI can also list and search{" "}
        <code className="font-mono text-foreground">{HEROCN_NS}</code> items
        once you have registered the namespace.
      </DocsP>
    </DocsShell>
  )
}
