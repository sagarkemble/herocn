import {
  ComponentCatalog,
  type CatalogGroup,
} from "@/components/docs/component-catalog"
import { getCatalogThumbnail } from "@/components/docs/catalog-thumbnails"
import {
  docsHref,
  groups,
  pageBySlug,
  slugify,
  type TocItem,
} from "@/components/docs/data"
import { loaders } from "@/components/docs/loaders"
import { DocsShell } from "@/components/docs/shell"
import { DocsToc } from "@/components/docs/toc"

export const metadata = {
  title: "All Components - herocn docs",
  description:
    "Browse every herocn component, grouped by purpose, with previews and links to installation and examples.",
}

const toc: TocItem[] = groups.map(([name]) => ({
  id: slugify(name),
  title: name,
  depth: 2,
}))

export default async function ComponentsIndex() {
  const catalogGroups: CatalogGroup[] = await Promise.all(
    groups.map(async ([name, slugs]) => ({
      name,
      id: slugify(name),
      items: await Promise.all(
        slugs.map(async (slug) => {
          const page = pageBySlug[slug]
          const thumbnail = getCatalogThumbnail(slug)
          if (thumbnail) {
            return {
              slug,
              title: page.title,
              href: docsHref(slug),
              preview: thumbnail,
              scale: 1,
            }
          }
          const previewName =
            page.usage?.name ??
            page.sections.find((section) => section.examples.length > 0)
              ?.examples[0]
          const { previews } = await loaders[slug]()
          const Preview = previewName ? previews[previewName] : undefined

          return {
            slug,
            title: page.title,
            href: docsHref(slug),
            preview: Preview ? <Preview /> : null,
            scale: ["calendar", "chart", "table", "card", "carousel"].includes(
              slug
            )
              ? 0.62
              : 0.78,
          }
        })
      ),
    }))
  )

  return (
    <DocsShell toc={<DocsToc items={toc} />}>
      <section className="mb-10 flex flex-col gap-3">
        <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.022em] text-foreground md:text-4xl md:leading-10">
          All Components
        </h1>
        <p className="max-w-[560px] text-base leading-6 text-(--docs-fg-muted)">
          Explore every herocn component in one place. Browse the previews, then
          open a component for installation, usage, and examples.
        </p>
      </section>
      <ComponentCatalog groups={catalogGroups} />
    </DocsShell>
  )
}
