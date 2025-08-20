export const siteConfig = {
  name: "Cawol Starter",
  description:
    "A reusable Next.js starter with shadcn/ui, dark mode, and common pages.",
  url: "https://example.com",
  ogImage: "/vercel.svg",
  links: {
    github: "",
    twitter: "",
  },
  mainNav: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
  ],
  footerNav: [
    { title: "Privacy", href: "/privacy" },
    { title: "Terms", href: "/terms" },
  ],
} as const

export type SiteConfig = typeof siteConfig
