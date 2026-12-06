"use client"

import { useState } from "react"
import Link from "next/link"
import {
  CheckIcon,
  CodeIcon,
  FilePlusIcon,
  MailIcon,
  MessageSquareIcon,
  PaletteIcon,
  SaveIcon,
  UserIcon,
} from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardTitle, CardDescription } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog"

/** Interactive UI specimens, with no account, billing, or backend service implied. */
export function ComponentCollage() {
  const [price, setPrice] = useState([250])
  const [otp, setOtp] = useState("4320")
  const [saved, setSaved] = useState(false)
  const [action, setAction] = useState("Choose an action to try it.")
  const [channel, setChannel] = useState("chats")
  return (
    <div className="mt-10 border-y border-border/60 py-10 sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-[0.85fr_1.15fr_1fr] lg:gap-8">
        <div className="mx-auto flex w-full max-w-sm flex-col gap-8 lg:pr-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="collage-email">
              Your email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="collage-email"
              required
              type="email"
              placeholder="you@example.com"
              aria-describedby="collage-email-help"
            />
            <p
              id="collage-email-help"
              className="text-xs text-muted-foreground"
            >
              Enter an email to try this field.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Label id="collage-role-label">Your role</Label>
            <Select
              items={[
                { label: "Designer", value: "designer" },
                { label: "Developer", value: "developer" },
                { label: "Both", value: "both" },
              ]}
            >
              <SelectTrigger
                className="w-full"
                aria-labelledby="collage-role-label"
              >
                <SelectValue placeholder="Select one" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="designer">Designer</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
                <SelectItem value="both">Both</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Checkbox defaultChecked aria-label="Example checkbox" />
            <Switch defaultChecked aria-label="Example switch" />
            <RadioGroup
              defaultValue="second"
              aria-label="Example radio options"
              className="flex gap-5"
            >
              <RadioGroupItem value="first" aria-label="First option" />
              <RadioGroupItem value="second" aria-label="Second option" />
            </RadioGroup>
            <Spinner aria-label="Loading example" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between text-sm">
              <Label id="collage-price-label">Price</Label>
              <output>${price[0].toFixed(2)}</output>
            </div>
            <Slider
              aria-labelledby="collage-price-label"
              min={0}
              max={500}
              step={10}
              value={price}
              onValueChange={(value) =>
                setPrice(Array.isArray(value) ? value : [value])
              }
            />
          </div>
          <Tabs defaultValue="1d">
            <TabsList aria-label="Example time range">
              {["1D", "7D", "1M", "1Y", "All"].map((label) => (
                <TabsTrigger key={label} value={label.toLowerCase()}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Tabs value={channel} onValueChange={setChannel}>
            <TabsList aria-label="Example inbox view">
              <TabsTrigger value="chats">
                <MessageSquareIcon />
                Chats
              </TabsTrigger>
              <TabsTrigger value="emails">
                <MailIcon />
                Emails
              </TabsTrigger>
            </TabsList>
            <p
              className="mt-2 text-xs text-muted-foreground"
              aria-live="polite"
            >
              {channel === "chats"
                ? "Your conversations, in one place."
                : "Your email, organized in one inbox."}
            </p>
          </Tabs>
          <Card>
            <CardDescription>Actions</CardDescription>
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => setAction("New file created in this preview.")}
            >
              <FilePlusIcon />
              New file
            </Button>
            <Button
              variant="ghost"
              className="justify-start"
              onClick={() => setAction("Preview changes saved.")}
            >
              <SaveIcon />
              Save file
            </Button>
            <Separator />
            <Button
              variant="destructive-soft"
              onClick={() =>
                setAction("Preview reset. No real files were changed.")
              }
            >
              Reset preview
            </Button>
            <p className="text-xs text-muted-foreground" role="status">
              {action}
            </p>
          </Card>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-col gap-8">
          <div className="flex justify-center">
            <AvatarGroup>
              {["A", "J", "M", "S", "R"].map((letter) => (
                <Avatar key={letter}>
                  <AvatarFallback>{letter}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+2</AvatarGroupCount>
            </AvatarGroup>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div>
              <Label htmlFor="collage-otp">Verify account</Label>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a six-digit verification code.
              </p>
            </div>
            <InputOTP
              id="collage-otp"
              maxLength={6}
              value={otp}
              onChange={setOtp}
            >
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <InputOTPSlot key={index} index={index} />
                ))}
              </InputOTPGroup>
            </InputOTP>
            <button
              type="button"
              className="text-sm text-muted-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              onClick={() => setOtp("")}
            >
              Clear code
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                "default",
                "secondary",
                "tertiary",
                "destructive",
                "destructive-soft",
                "ghost",
              ] as const
            ).map((variant) => (
              <Button key={variant} size="sm" variant={variant}>
                Click me
              </Button>
            ))}
          </div>
          <Card>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>h</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">herocn</p>
                <p className="text-sm text-muted-foreground">
                  Components for your next React app.
                </p>
              </div>
            </div>
            <p className="py-3 text-sm leading-relaxed">
              HeroUI’s visual language.
              <br />
              The shadcn workflow you already know.
            </p>
            <Separator />
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge>Copyable source</Badge>
              <Badge variant="primary">Made for React</Badge>
            </div>
          </Card>
          <Card variant="secondary">
            <div className="flex items-center gap-3">
              <CheckIcon className="size-5 shrink-0 text-success" />
              <div className="flex-1">
                <CardTitle>Changes saved</CardTitle>
                <CardDescription>Your workspace is up to date.</CardDescription>
              </div>
            </div>
          </Card>
          <div className="flex items-center justify-between gap-4 p-3">
            <div>
              <Label htmlFor="collage-notifications">Allow notifications</Label>
              <p className="mt-1 text-sm text-muted-foreground">
                Receive updates about your workspace.
              </p>
            </div>
            <Switch
              id="collage-notifications"
              aria-label="Allow notifications"
              defaultChecked
            />
          </div>
        </div>
        <div className="mx-auto grid w-full max-w-sm gap-5 md:col-span-2 md:max-w-none md:grid-cols-2 lg:col-span-1 lg:max-w-sm lg:grid-cols-1">
          <Card>
            <div className="flex flex-col items-center gap-4 py-3 text-center">
              <Avatar>
                <AvatarFallback>
                  <UserIcon className="size-5" />
                </AvatarFallback>
              </Avatar>
              <CardTitle>Create an account</CardTitle>
              <CardDescription>
                A sign-up layout built with herocn.
                <br />
                Try the dialog below.
              </CardDescription>
              <Dialog>
                <DialogTrigger render={<Button className="w-full" />}>
                  Preview a dialog
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create your account</DialogTitle>
                    <DialogDescription>
                      An interactive dialog specimen. This preview does not
                      create an account.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogClose render={<Button />}>
                    Looks good <CheckIcon />
                  </DialogClose>
                </DialogContent>
              </Dialog>
              <div className="flex w-full items-center gap-3">
                <Separator className="flex-1" />
                <span className="text-xs text-muted-foreground">
                  Explore the kit
                </span>
                <Separator className="flex-1" />
              </div>
              <Button
                nativeButton={false}
                role="link"
                render={<Link href="/docs/components/input" />}
                variant="tertiary"
                className="w-full"
              >
                <MailIcon />
                Inputs and fields
              </Button>
              <Button
                nativeButton={false}
                role="link"
                render={<Link href="/docs/components/button" />}
                variant="tertiary"
                className="w-full"
              >
                <CodeIcon />
                Buttons and actions
              </Button>
            </div>
          </Card>
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                title: "Themes",
                detail: "Colors and typography",
                icon: PaletteIcon,
                href: "/themes",
              },
              {
                title: "Components",
                detail: "Source you can edit",
                icon: CodeIcon,
                href: "/registry",
              },
            ].map((item) => (
              <Card key={item.title}>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <item.icon className="size-6" />
                </div>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.detail}</CardDescription>
                <Separator />
                <Link
                  className="text-xs text-muted-foreground hover:text-foreground"
                  href={item.href}
                >
                  Explore
                </Link>
              </Card>
            ))}
          </div>
          <Card className="md:col-span-2 lg:col-span-1">
            <div className="flex size-10 items-center justify-center rounded-full bg-warning-soft text-warning">
              <SaveIcon className="size-5" />
            </div>
            <CardTitle>
              {saved ? "All changes saved" : "Unsaved changes"}
            </CardTitle>
            <CardDescription>
              {saved
                ? "Your preview is up to date."
                : "Save your changes before continuing."}
            </CardDescription>
            <div className="mt-3 flex gap-2">
              <Button
                variant="tertiary"
                className="flex-1"
                onClick={() => setSaved(false)}
              >
                Reset
              </Button>
              <Button className="flex-1" onClick={() => setSaved(true)}>
                {saved ? (
                  <>
                    <CheckIcon />
                    Saved
                  </>
                ) : (
                  "Save changes"
                )}
              </Button>
            </div>
            <span role="status" className="sr-only">
              {saved ? "Preview changes saved" : "Preview has unsaved changes"}
            </span>
          </Card>
        </div>
      </div>
    </div>
  )
}
