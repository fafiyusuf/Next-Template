"use client"

import { ModeToggle } from "@/components/mode-toggle"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function SiteHeader() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:h-16 sm:px-6">
        <Link href="/" className="font-semibold text-lg">
          {siteConfig.name}
        </Link>
        <nav className="ml-auto flex items-center gap-1 sm:gap-2">
          {siteConfig.mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-2 py-1 text-sm text-muted-foreground hover:text-foreground",
                pathname === item.href && "text-foreground"
              )}
            >
              {item.title}
            </Link>
          ))}
          <ModeToggle />
        </nav>
      </div>
    </header>
  )
}
