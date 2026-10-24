import Link from "next/link";

export const metadata = { title: "Page not found" };

/** Soft, girly 404: floating hearts and a bow, big script "oops", two buttons. */
export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <style>{`
        @keyframes float { 0%,100% { transform: translateY(0) rotate(var(--r, 0deg)); } 50% { transform: translateY(-14px) rotate(calc(var(--r, 0deg) + 4deg)); } }
        @keyframes drift { 0% { transform: translate(0,0) scale(1); opacity:.9 } 50% { transform: translate(6px,-10px) scale(1.04); opacity:1 } 100% { transform: translate(0,0) scale(1); opacity:.9 } }
        .float { animation: float 6s ease-in-out infinite; }
        .drift { animation: drift 9s ease-in-out infinite; }
      `}</style>

      {/* Soft blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="drift absolute -left-24 top-10 h-72 w-72 rounded-full bg-petal blur-3xl" />
        <div className="drift absolute -right-20 top-40 h-80 w-80 rounded-full bg-rose/15 blur-3xl [animation-delay:-3s]" />
        <div className="drift absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sand blur-3xl [animation-delay:-6s]" />
      </div>

      {/* Floating hearts */}
      <div aria-hidden className="pointer-events-none absolute inset-0 text-rose">
        <Heart className="float absolute left-[8%] top-[22%] h-7 w-7 opacity-70 [--r:-12deg]" />
        <Heart className="float absolute left-[18%] top-[62%] h-4 w-4 opacity-50 [--r:8deg] [animation-delay:-2s]" />
        <Heart className="float absolute right-[12%] top-[18%] h-5 w-5 opacity-60 [--r:14deg] [animation-delay:-4s]" />
        <Heart className="float absolute right-[22%] top-[66%] h-8 w-8 opacity-40 [--r:-6deg] [animation-delay:-1s]" />
        <Heart className="float absolute left-[46%] top-[12%] h-3.5 w-3.5 opacity-60 [--r:20deg] [animation-delay:-5s]" />
        <Heart className="float absolute right-[40%] top-[80%] h-5 w-5 opacity-50 [--r:-18deg] [animation-delay:-3s]" />
      </div>

      <div className="container-site relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <Bow className="float h-16 w-auto text-rose [--r:-4deg]" />
        <p className="mt-6 font-script text-[44px] leading-[1.4] text-rose sm:text-[64px]">oops!</p>
        <h1 className="mt-1 font-heading text-[34px] font-semibold leading-[1.05] tracking-heading text-rose sm:text-[52px]">
          This page slipped off the hanger.
        </h1>
        <p className="mx-auto mt-4 max-w-md font-detail text-[16px] font-medium leading-relaxed text-ink/75">
          The link might be old, or the style has sold out. Let&apos;s find you something lovely instead.
        </p>
        <p className="mt-6 font-heading text-[120px] font-light leading-none tracking-heading text-rose/15 sm:text-[160px]">404</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary rounded-md px-8 py-4 font-detail text-[15px] font-normal uppercase tracking-[0.06em]">
            Take me home
          </Link>
          <Link href="/shop?f=new" className="rounded-md border border-rose bg-white px-8 py-4 font-detail text-[15px] font-normal uppercase tracking-[0.06em] text-rose transition-colors hover:bg-petal">
            See what&apos;s new
          </Link>
        </div>
      </div>
    </div>
  );
}

function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 21s-7.5-4.6-7.5-10.3A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7.5 2.7C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}

function Bow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 70" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" className={className}>
      <path d="M60 35 C 40 12, 10 14, 10 34 C 10 52, 40 56, 60 35 Z" fill="rgba(176,58,106,0.12)" />
      <path d="M60 35 C 80 12, 110 14, 110 34 C 110 52, 80 56, 60 35 Z" fill="rgba(176,58,106,0.12)" />
      <path d="M60 35 C 52 46, 44 56, 40 66 M60 35 C 68 46, 76 56, 80 66" />
      <circle cx="60" cy="35" r="6" fill="currentColor" />
    </svg>
  );
}
