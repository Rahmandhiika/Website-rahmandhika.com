import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">Page not found</h1>
        <p className="text-lg">This page doesn&apos;t exist, or it moved.</p>
        <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-bold text-cream transition-colors hover:bg-blue">Back to home</Link>
      </div>
    </main>
  );
}
