import Link from "next/link";
import Waitlist from "./Waitlist";
import { tagline, trust } from "@/lib/home";
import Logo from "./Logo";

const socials = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "TikTok", href: "https://tiktok.com/" },
  { label: "Pinterest", href: "https://pinterest.com/" },
  { label: "Facebook", href: "https://facebook.com/" },
];

export default function Footer() {
  return (
    <footer className="mt-20">
      {/* Trust row */}
      <div className="border-y border-ink/10">
        <div className="container-site grid grid-cols-2 gap-6 py-6 sm:max-w-2xl">
          {trust.map((t) => (
            <div key={t.title} className="text-center">
              <p className="text-[14px] font-medium">{t.title}</p>
              <p className="text-[13px] text-ink/60">{t.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tagline */}
      <p className="container-site py-14 text-center font-display text-3xl italic text-rose sm:text-4xl">{tagline}</p>

      {/* Columns */}
      <div className="border-t border-ink/10 bg-petal/50">
        <div className="container-site grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
          <div className="space-y-6 text-[14px]">
            <div>
              <p className="font-medium">Shipping & returns</p>
              <p className="mt-1 text-ink/65">Free US shipping on orders over $75. Easy 30-day exchanges.</p>
            </div>
            <div>
              <p className="font-medium">Fit help</p>
              <p className="mt-1 text-ink/65">
                Not sure of your size? Our{" "}
                <Link href="/size-guide" className="underline underline-offset-2 hover:text-rose">
                  fit guide
                </Link>{" "}
                makes it simple.
              </p>
            </div>
            <div>
              <p className="font-medium">Get in touch</p>
              <p className="mt-1 text-ink/65">
                Questions or feedback?{" "}
                <a href="mailto:hello@mireya.com" className="underline underline-offset-2 hover:text-rose">
                  We'd love to hear from you.
                </a>
              </p>
            </div>
          </div>

          <FooterCol
            title="About Mireya"
            links={[
              ["/about", "Our story"],
              ["/shop?f=new", "New arrivals"],
              ["/shop?f=best", "Best sellers"],
              ["/shop?f=sale", "Sale"],
            ]}
          />
          <FooterCol
            title="Help"
            links={[
              ["mailto:hello@mireya.com", "Customer service"],
              ["/size-guide", "Size & fit guide"],
              ["/policies/shipping-returns", "Shipping & returns"],
              ["/policies/shipping-returns", "FAQs"],
              ["mailto:hello@mireya.com", "Track my order"],
            ]}
          />

          <div>
            <p className="font-display text-2xl italic text-rose">New drops first to the list</p>
            <p className="mt-2 text-[14px] text-ink/65">Early access and launch-day pricing. No spam, ever.</p>
            <div className="mt-4">
              <Waitlist compact />
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-[13px]">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-rose">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container-site flex flex-col gap-3 border-t border-ink/10 py-6 text-[12px] text-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <Logo className="h-8 w-auto text-rose" />
          <div className="flex flex-wrap gap-4">
            <Link href="/policies/terms" className="hover:text-rose">
              Terms of use
            </Link>
            <Link href="/policies/privacy" className="hover:text-rose">
              Privacy policy
            </Link>
            <Link href="/policies/privacy" className="hover:text-rose">
              Do not sell or share my personal information
            </Link>
          </div>
          <p>© {new Date().getFullYear()} Mireya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[14px] font-medium">{title}</p>
      <ul className="mt-3 space-y-2 text-[14px] text-ink/65">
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
