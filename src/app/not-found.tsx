export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[60dvh] max-w-3xl place-items-center px-4 py-10 text-center sm:px-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">404 - Page not found</h1>
        <p className="text-muted-foreground">The page you are looking for does not exist.</p>
        <a href="/" className="underline underline-offset-4">Go back home</a>
      </div>
    </section>
  )
}
