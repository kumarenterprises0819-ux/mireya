import Link from "next/link";
import Waitlist from "./Waitlist";
import { tagline, trust } from "@/lib/home";
import Logo from "./Logo";
import { CookieSettingsLink } from "./CookieSettings";

const socials = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "TikTok", href: "https://tiktok.com/" },
  { label: "Pinterest", href: "https://pinterest.com/" },
  { label: "Facebook", href: "https://facebook.com/" },
];

/* Footer text is Rajdhani: headings SemiBold (600), everything else Medium (500). */

export default function Footer() {
  return (
    <footer className="mt-20 font-detail tracking-normal">
      {/* Trust row */}
      <div className="container-site flex flex-wrap justify-center gap-x-24 gap-y-5 py-7">
        {trust.map((t, i) => (
          <div key={t.title} className="flex items-start gap-3">
            {i === 0 ? <TruckIcon /> : <ReturnIcon />}
            <div>
              <p className="text-[15px] font-semibold leading-tight">{t.title}</p>
              <p className="text-[14px] font-medium text-ink/70">{t.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tagline: Zapfino Extra LT Pro 55px, brand pink */}
      <p className="container-site px-6 py-12 text-center font-script text-[42px] leading-[1.55] tracking-heading text-rose sm:py-16 sm:text-[64px] lg:text-[76px]">
        {tagline}
      </p>

      {/* Columns */}
      <div className="container-site grid gap-12 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-6 text-[15px]">
          <div>
            <p className="font-semibold">
              <Link href="/policies/shipping-returns" className="hover:text-rose">
                Shipping &amp; Returns
              </Link>
            </p>
            <p className="font-medium text-ink/75">
              Free US shipping on orders over $75.{" "}
              <Link href="/policies/shipping-returns" className="underline underline-offset-2 hover:text-rose">
                Free 30-day exchanges.
              </Link>
            </p>
          </div>
          <div>
            <p className="font-semibold">
              <Link href="/size-guide" className="hover:text-rose">
                Fit Help
              </Link>
            </p>
            <p className="font-medium text-ink/75">
              Not sure of your size? Our{" "}
              <Link href="/size-guide" className="underline underline-offset-2 hover:text-rose">
                fit guide
              </Link>{" "}
              makes it simple.
            </p>
          </div>
          <div>
            <p className="font-semibold">
              <Link href="mailto:hello@mireya.com" className="hover:text-rose">
                Get in Touch
              </Link>
            </p>
            <p className="font-medium text-ink/75">
              Questions?{" "}
              <a href="mailto:hello@mireya.com" className="underline underline-offset-2 hover:text-rose">
                Email us.
              </a>{" "}
              Or{" "}
              <Link href="/feedback" className="underline underline-offset-2 hover:text-rose">
                give us feedback.
              </Link>
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <FooterCol
            title="About mireya"
            links={[
              ["/about", "Our Story"],
              ["/journal", "The mireya Journal"],
              ["/reviews", "Reviews"],
            ]}
          />
          <FooterCol
            title="Help"
            links={[
              ["mailto:hello@mireya.com", "Customer Service"],
              ["/size-guide", "Size & Fit Guide"],
              ["/policies/shipping-returns", "Shipping & Returns"],
              ["/faq", "FAQs"],
              ["mailto:hello@mireya.com", "Track My Order"],
            ]}
          />
        </div>

        <div>
          <p className="text-[15px] font-semibold">New drops first to the list</p>
          <div className="mt-3">
            <Waitlist compact />
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-[15px] font-medium">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-rose">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container-site flex flex-col gap-4 py-8 text-[13px] font-medium sm:flex-row sm:items-center sm:justify-between">
        <Logo className="h-12 w-auto text-rose sm:h-9" />
        <div className="flex flex-wrap gap-4">
          <Link href="/policies/terms" className="hover:text-rose">
            Terms of Use
          </Link>
          <Link href="/policies/privacy" className="hover:text-rose">
            Privacy Policy
          </Link>
          <Link href="/policies/text-terms" className="hover:text-rose">
            Text Terms
          </Link>
          <CookieSettingsLink className="hover:text-rose">Do Not Sell or Share My Personal Information</CookieSettingsLink>
        </div>
        <p className="text-ink/60">© {new Date().getFullYear()} mireya. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[15px] font-semibold">{title}</p>
      <ul className="mt-2 space-y-1.5 text-[15px] font-medium">
        {links.map(([href, label]) => (
          <li key={label}>
            <Link href={href} className="hover:text-rose">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TruckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 shrink-0" aria-hidden>
      <path d="M3 7h10v8H3zM13 10h4l3 3v2h-7z" strokeLinejoin="round" />
      <circle cx="7" cy="17" r="1.6" />
      <circle cx="17" cy="17" r="1.6" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 shrink-0" aria-hidden>
      <path d="M4 9h13l-3-3M20 15H7l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
