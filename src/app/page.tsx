import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="space-y-6 text-center">
            <h1 className="text-balance text-4xl font-bold sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="text-balance text-muted-foreground sm:text-lg">
              {siteConfig.description}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/about" className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
                About
              </Link>
              <Link href="/contact" className="rounded-md border px-4 py-2">
                Contact
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
