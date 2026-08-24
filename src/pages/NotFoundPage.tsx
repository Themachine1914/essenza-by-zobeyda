import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-display text-4xl">Page not found</h1>
      <p className="mt-3 text-ink-soft">That page is not in the Essenza catalog.</p>
      <Button to="/" className="mt-8">
        Go home
      </Button>
    </div>
  );
}
