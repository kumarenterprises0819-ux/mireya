import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site py-24 text-center">
      <h1 className="font-display text-5xl tracking-tightest">That page has moved on.</h1>
      <p className="mt-4 text-ink/70">The link may be old, or the style may have sold out.</p>
      <Link href="/shop" className="btn-primary mt-8 py-4 px-8 text-base">Back to the shop</Link>
    </div>
  );
}
