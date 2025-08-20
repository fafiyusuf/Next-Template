export const metadata = {
  title: "Contact",
}

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="text-muted-foreground">
        Reach us via email at <a href="mailto:hello@example.com" className="underline underline-offset-4">hello@example.com</a>.
      </p>
    </section>
  )
}
