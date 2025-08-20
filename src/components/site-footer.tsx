import { siteConfig } from "@/config/site"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {siteConfig.name}.</p>
        <nav className="flex flex-wrap gap-3">
          {siteConfig.footerNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted-foreground hover:text-foreground">
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
