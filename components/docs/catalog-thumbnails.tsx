import type * as React from "react"
import {
  BoldIcon,
  CheckIcon,
  ChevronDownIcon,
  EllipsisIcon,
  ImageIcon,
  InboxIcon,
  InfoIcon,
  ItalicIcon,
  SearchIcon,
  ThumbsUpIcon,
  UnderlineIcon,
  VideoIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Checkbox } from "@/components/ui/checkbox"
import { CloseButton } from "@/components/ui/close-button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

function SidebarThumbnail() {
  return (
    <div className="flex h-32 w-44 overflow-hidden rounded-xl border border-border bg-background shadow-sm">
      <div className="flex w-20 flex-col gap-2 border-r border-border bg-surface-secondary p-2">
        <div className="h-3 w-10 rounded bg-foreground/25" />
        <div className="mt-2 h-2 w-12 rounded bg-foreground/15" />
        <div className="h-2 w-9 rounded bg-foreground/15" />
        <div className="h-2 w-11 rounded bg-foreground/15" />
      </div>
      <div className="flex-1 p-3">
        <div className="h-2 w-10 rounded bg-foreground/15" />
        <div className="mt-4 h-10 rounded-lg bg-surface-secondary" />
      </div>
    </div>
  )
}

function MiniPanel({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="w-44 rounded-xl border border-border bg-background p-3 shadow-md">
      <p className="text-xs font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
        {detail}
      </p>
      <div className="mt-3 flex justify-end gap-1.5">
        <span className="rounded-full bg-default px-2 py-1 text-[9px] text-default-foreground">
          Cancel
        </span>
        <span className="rounded-full bg-primary px-2 py-1 text-[9px] text-primary-foreground">
          Continue
        </span>
      </div>
    </div>
  )
}

function MiniMenu({ label }: { label: string }) {
  return (
    <div className="w-36 rounded-xl border border-border bg-background p-1.5 text-[10px] shadow-md">
      <p className="px-2 py-1 font-medium text-muted-foreground">{label}</p>
      <p className="rounded-md bg-default px-2 py-1.5 text-foreground">
        New file
      </p>
      <p className="px-2 py-1.5 text-foreground">Copy link</p>
      <p className="px-2 py-1.5 text-foreground">Settings</p>
    </div>
  )
}

export function getCatalogThumbnail(slug: string): React.ReactNode | null {
  switch (slug) {
    case "button":
      return (
        <Button size="xs">
          <SearchIcon data-icon="inline-start" />
          Search
        </Button>
      )
    case "button-group":
      return (
        <ButtonGroup>
          <Button variant="tertiary" size="xs">
            <ImageIcon data-icon="inline-start" />
            Photos
          </Button>
          <Button variant="tertiary" size="xs">
            <VideoIcon data-icon="inline-start" />
            Videos
          </Button>
          <Button variant="tertiary" size="icon-xs" aria-label="More">
            <EllipsisIcon />
          </Button>
        </ButtonGroup>
      )
    case "close-button":
      return <CloseButton />
    case "toggle":
      return (
        <div className="flex items-center gap-2">
          <Toggle size="xs" aria-label="Like">
            <ThumbsUpIcon /> Like
          </Toggle>
          <Toggle size="xs" defaultPressed aria-label="Liked">
            <ThumbsUpIcon /> Like
          </Toggle>
        </div>
      )
    case "toggle-group":
      return (
        <ToggleGroup multiple size="xs" defaultValue={["underline"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      )
    case "checkbox":
      return (
        <div className="flex items-center gap-5">
          <Checkbox aria-label="Unchecked" className="size-5" />
          <Checkbox aria-label="Checked" className="size-5" defaultChecked />
        </div>
      )
    case "field":
      return (
        <Field className="w-44" data-invalid>
          <FieldLabel htmlFor="catalog-username" className="text-xs">
            Username
          </FieldLabel>
          <Input
            id="catalog-username"
            aria-invalid
            placeholder="Your username"
            readOnly
          />
          <p className="text-[10px] text-destructive">At least 3 characters</p>
        </Field>
      )
    case "input":
      return (
        <Input
          className="w-44"
          placeholder="Enter your name"
          readOnly
          aria-label="Name"
        />
      )
    case "input-otp":
      return (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-foreground">
            Verify account
          </span>
          <div className="flex gap-1.5">
            {["1", "2", "", ""].map((digit, index) => (
              <span
                key={index}
                className="flex size-9 items-center justify-center rounded-xl bg-input text-sm font-medium text-foreground"
              >
                {digit}
              </span>
            ))}
          </div>
        </div>
      )
    case "label":
      return (
        <div className="w-44 space-y-2">
          <Label htmlFor="catalog-name">Name</Label>
          <Input id="catalog-name" placeholder="Enter your name" readOnly />
        </div>
      )
    case "textarea":
      return (
        <Textarea
          className="h-20 w-44 resize-none"
          placeholder="Share a quick project update..."
          readOnly
          aria-label="Project update"
        />
      )
    case "switch":
      return (
        <div className="flex items-center gap-4">
          <Switch aria-label="Off" />
          <Switch aria-label="On" defaultChecked />
        </div>
      )
    case "slider":
      return <Slider className="w-40" defaultValue={[60]} aria-label="Volume" />
    case "calendar":
      return (
        <div className="w-44 rounded-xl border border-border bg-background p-2 text-center text-[9px] shadow-sm">
          <div className="flex items-center justify-between px-1 font-medium text-foreground">
            <span>‹</span>
            <span>December 2026</span>
            <span>›</span>
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1 text-muted-foreground">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
              <span key={index}>{day}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1 text-foreground">
            <span />
            <span />
            {Array.from({ length: 28 }, (_, index) => index + 1).map((day) => (
              <span
                key={day}
                className={
                  day === 13
                    ? "rounded-full bg-primary text-primary-foreground"
                    : ""
                }
              >
                {day}
              </span>
            ))}
          </div>
        </div>
      )
    case "accordion":
      return (
        <div className="w-44 divide-y divide-border text-xs text-foreground">
          <div className="flex items-center justify-between py-2">
            <span>What is herocn?</span>
            <ChevronDownIcon className="size-3.5" />
          </div>
          <div className="flex items-center justify-between py-2">
            <span>How do I install it?</span>
            <ChevronDownIcon className="size-3.5" />
          </div>
        </div>
      )
    case "menubar":
      return (
        <div className="flex gap-3 rounded-lg bg-default px-3 py-2 text-xs text-default-foreground">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Help</span>
        </div>
      )
    case "navigation-menu":
      return (
        <div className="flex gap-3 rounded-lg bg-default px-3 py-2 text-xs text-default-foreground">
          <span>Home</span>
          <span>Components⌄</span>
          <span>Docs⌄</span>
        </div>
      )
    case "pagination":
      return (
        <div className="flex items-center gap-1 text-xs text-foreground">
          <span className="px-2">‹</span>
          <span className="rounded-full bg-default px-2 py-1">1</span>
          <span className="rounded-full bg-primary px-2 py-1 text-primary-foreground">
            2
          </span>
          <span className="rounded-full bg-default px-2 py-1">3</span>
          <span className="px-2">›</span>
        </div>
      )
    case "tabs":
      return (
        <div className="w-44 rounded-xl border border-border bg-background p-2 text-xs shadow-sm">
          <div className="flex gap-2 border-b border-border pb-2">
            <span className="font-medium text-primary">Overview</span>
            <span className="text-muted-foreground">Analytics</span>
          </div>
          <p className="pt-3 font-medium text-foreground">Overview</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Your workspace at a glance.
          </p>
        </div>
      )
    case "alert-dialog":
      return (
        <MiniPanel
          title="Delete project?"
          detail="This action cannot be undone."
        />
      )
    case "dialog":
      return (
        <MiniPanel title="Edit profile" detail="Update your account details." />
      )
    case "drawer":
      return (
        <div className="flex h-28 w-44 flex-col justify-end overflow-hidden rounded-xl border border-border bg-surface-secondary">
          <div className="rounded-t-xl border-t border-border bg-background p-3 shadow-sm">
            <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-border" />
            <p className="text-xs font-medium">Your settings</p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Make changes here.
            </p>
          </div>
        </div>
      )
    case "sheet":
      return (
        <div className="flex h-28 w-44 overflow-hidden rounded-xl border border-border bg-surface-secondary">
          <div className="flex-1" />
          <div className="w-28 border-l border-border bg-background p-3 shadow-sm">
            <p className="text-xs font-medium">Settings</p>
            <p className="mt-2 text-[10px] text-muted-foreground">
              Profile details
            </p>
            <div className="mt-3 h-3 rounded bg-default" />
          </div>
        </div>
      )
    case "hover-card":
    case "popover":
      return (
        <MiniPanel
          title={slug === "hover-card" ? "@herocn" : "Quick settings"}
          detail={
            slug === "hover-card"
              ? "A component library for shadcn."
              : "Choose your preferences."
          }
        />
      )
    case "toast":
      return (
        <div className="flex w-44 items-center gap-2 rounded-xl border border-border bg-background p-3 text-xs shadow-md">
          <CheckIcon className="size-4 text-success" />
          <span>Changes saved</span>
        </div>
      )
    case "tooltip":
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="rounded-lg bg-foreground px-2 py-1 text-[10px] text-background">
            Helpful tip
          </div>
          <span className="rounded-full bg-default px-3 py-1 text-xs">
            Hover
          </span>
        </div>
      )
    case "command":
    case "context-menu":
    case "dropdown-menu":
      return (
        <MiniMenu label={slug === "command" ? "Search commands" : "Actions"} />
      )
    case "avatar":
      return (
        <div className="flex items-center -space-x-2">
          <Avatar>
            <AvatarFallback>SK</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>
      )
    case "badge":
      return (
        <div className="flex items-center gap-2">
          <Badge variant="primary">New</Badge>
          <Badge variant="success">Active</Badge>
        </div>
      )
    case "chart":
      return (
        <div className="w-44 rounded-xl border border-border bg-background p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">Visitors</span>
            <span className="text-xs font-semibold">12.4k</span>
          </div>
          <svg
            viewBox="0 0 160 70"
            aria-hidden="true"
            className="mt-2 h-16 w-full text-primary"
          >
            <path
              d="M0 58 C20 50 26 62 42 42 S69 49 84 27 S108 37 125 18 S145 23 160 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )
    case "empty":
      return (
        <div className="flex flex-col items-center text-center">
          <InboxIcon className="size-6 text-muted-foreground" />
          <p className="mt-2 text-xs font-semibold">No projects yet</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Create your first project.
          </p>
          <Button size="xs" className="mt-3">
            Create project
          </Button>
        </div>
      )
    case "table":
      return (
        <div className="w-44 overflow-hidden rounded-xl border border-border bg-background text-[10px] shadow-sm">
          <div className="grid grid-cols-2 bg-default px-3 py-2 font-semibold">
            <span>Order</span>
            <span>Status</span>
          </div>
          <div className="grid grid-cols-2 border-t border-border px-3 py-2">
            <span>#1001</span>
            <span>Paid</span>
          </div>
          <div className="grid grid-cols-2 border-t border-border px-3 py-2">
            <span>#1002</span>
            <span>Pending</span>
          </div>
        </div>
      )
    case "alert":
      return (
        <div className="flex w-44 gap-2 rounded-xl border border-border bg-background p-3 shadow-sm">
          <InfoIcon className="size-4 shrink-0 text-primary" />
          <div>
            <p className="text-xs font-semibold">New feature available</p>
            <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
              You can now customize your theme.
            </p>
          </div>
        </div>
      )
    case "progress":
      return <Progress className="w-40" value={64} aria-label="Progress" />
    case "skeleton":
      return (
        <div className="flex w-40 items-center gap-3">
          <Skeleton className="size-9 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-2 w-4/5" />
            <Skeleton className="h-2 w-3/5" />
          </div>
        </div>
      )
    case "spinner":
      return <Spinner />
    case "separator":
      return (
        <div className="flex w-40 items-center justify-center gap-3 text-xs text-muted-foreground">
          <span>Overview</span>
          <Separator orientation="vertical" className="h-4" />
          <span>Details</span>
        </div>
      )
    case "card":
      return (
        <div className="w-44 rounded-xl border border-border bg-background p-3 shadow-sm">
          <p className="text-xs font-semibold">Project overview</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Your workspace is ready.
          </p>
          <div className="mt-3 h-8 rounded-lg bg-default" />
          <div className="mt-3 flex justify-end">
            <span className="rounded-full bg-primary px-2 py-1 text-[9px] text-primary-foreground">
              View project
            </span>
          </div>
        </div>
      )
    case "surface":
      return (
        <div className="flex w-44 gap-2">
          <div className="flex-1 rounded-xl border border-border bg-background p-3 shadow-sm">
            <div className="h-2 w-12 rounded bg-foreground/25" />
            <div className="mt-2 h-2 w-16 rounded bg-foreground/10" />
          </div>
          <div className="flex-1 rounded-xl bg-surface-secondary p-3">
            <div className="h-2 w-12 rounded bg-foreground/25" />
            <div className="mt-2 h-2 w-16 rounded bg-foreground/10" />
          </div>
        </div>
      )
    case "sidebar":
      return <SidebarThumbnail />
    default:
      return null
  }
}
