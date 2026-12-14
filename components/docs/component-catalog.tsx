"use client"

import * as React from "react"
import Link from "next/link"
import { SearchIcon, XIcon } from "lucide-react"

export type CatalogGroup = {
  name: string
  id: string
  items: {
    slug: string
    title: string
    href: string
    preview: React.ReactNode
    scale: number
  }[]
}

export function ComponentCatalog({ groups }: { groups: CatalogGroup[] }) {
  const [query, setQuery] = React.useState("")
  const normalizedQuery = query.trim().toLowerCase()
  const filteredGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          !normalizedQuery ||
          `${item.title} ${group.name}`.toLowerCase().includes(normalizedQuery)
      ),
    }))
    .filter((group) => group.items.length > 0)
  const resultCount = filteredGroups.reduce(
    (count, group) => count + group.items.length,
    0
  )

  return (
    <>
      <div className="mb-9 flex flex-wrap items-center justify-between gap-3">
        <p className="rounded-full bg-surface-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground">
          {normalizedQuery
            ? `${resultCount} results`
            : `${resultCount} components`}
        </p>
        <div className="relative w-full sm:w-64">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter components"
            aria-label="Filter components"
            className="h-10 w-full rounded-full border border-transparent bg-surface-secondary pr-10 pl-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:text-foreground focus-visible:focus-ring"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {filteredGroups.length ? (
        <div className="flex flex-col gap-12">
          {filteredGroups.map((group) => (
            <section key={group.id} aria-labelledby={group.id}>
              <h2
                id={group.id}
                className="mb-5 scroll-m-28 text-xl leading-7 font-semibold tracking-[-0.015em] text-foreground"
              >
                <a href={`#${group.id}`}>{group.name}</a>
              </h2>
              <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <div
                    key={item.slug}
                    className="group relative min-w-0 rounded-[18px] outline-none focus-within:ring-2 focus-within:ring-ring"
                  >
                    <div
                      inert
                      aria-hidden="true"
                      className="pointer-events-none flex h-50 min-w-0 items-center justify-center overflow-hidden rounded-[18px] border-2 border-border/60 bg-background p-4 shadow-sm transition-[border-color,box-shadow] select-none group-hover:border-border group-hover:shadow-md"
                    >
                      <div
                        style={{ zoom: item.scale }}
                        className="flex max-h-full w-full min-w-0 items-center justify-center overflow-hidden"
                      >
                        {item.preview}
                      </div>
                    </div>
                    <h3 className="mt-2.5 text-sm leading-6 font-medium text-foreground">
                      <Link
                        href={item.href}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {item.title}
                      </Link>
                    </h3>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface-secondary px-6 py-12 text-center">
          <p className="font-medium text-foreground">No components found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different name or category.
          </p>
        </div>
      )}
    </>
  )
}
