import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display font-extrabold text-5xl text-ink">Page not found</h1>
      <p className="mt-3 text-ink-soft/80">The page you are looking for does not exist.</p>
      <Link href="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
