"use client"

import { useEffect, useRef } from "react"

/** Progressive enhancement: content remains visible without JavaScript. */
export function LandingReveals() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (preference.matches) return
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main > section > *, main > section > div:first-child > *, footer"
      )
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const element = entry.target as HTMLElement
          element.dataset.reveal = "visible"
          observer.unobserve(element)
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    )
    targets.forEach((element, index) => {
      // Avoid animating nested elements twice, and leave the hero's glyph motion alone.
      if (
        element.closest("section")?.id === "" ||
        element.parentElement?.closest("[data-reveal]")
      )
        return
      element.style.setProperty("--reveal-delay", `${(index % 2) * 90}ms`)
      element.dataset.reveal = "pending"
      observer.observe(element)
    })
    const showAll = () =>
      targets.forEach((el) => {
        el.dataset.reveal = "visible"
      })
    preference.addEventListener("change", showAll)
    return () => {
      observer.disconnect()
      preference.removeEventListener("change", showAll)
      targets.forEach((el) => {
        delete el.dataset.reveal
        el.style.removeProperty("--reveal-delay")
      })
    }
  }, [])
  return null
}

export function FooterGlow() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="footer-glow"
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty(
          "--glow-x",
          `${event.clientX - rect.left}px`
        )
        event.currentTarget.style.setProperty(
          "--glow-y",
          `${event.clientY - rect.top}px`
        )
      }}
    >
      <span>herocn</span>
      <span className="footer-glow-light">herocn</span>
    </div>
  )
}
