import Link from "next/link";
import Waitlist from "./Waitlist";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-petal/60">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-[32px] italic leading-none">Mireya</p>
          <p className="mt-4 max-w-xs text-[15px] text-ink/70">
            Lingerie and sleepwear designed for real days. New drops first to the list.
          </p>
          <div className="mt-6 max-w-sm">
            <Waitlist compact />
          </div>
        </div>

        <FooterCol
          title="Shop"
          links={[
            ["/shop", "All"],
            ["/shop?c=bras", "Bras"],
            ["/shop?c=bralettes", "Bralettes"],
            ["/shop?c=sets", "Sets"],
            ["/shop?c=bottoms", "Bottoms"],
            ["/shop?c=sleepwear", "Sleepwear"],
          ]}
        />
        <FooterCol
          title="Help"
          links={[
            ["/size-guide", "Size guide"],
            ["/policies/shipping-returns", "Shipping & returns"],
            ["mailto:hello@mireya.com", "Contact us"],
          ]}
        />
        <FooterCol
          title="Legal"
          links={[
            ["/policies/privacy", "Privacy policy"],
            ["/policies/terms", "Terms of service"],
          ]}
        />
      </div>
      <div className="container-site flex flex-col gap-2 border-t border-ink/10 py-6 text-[13px] text-ink/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Mireya. All rights reserved.</p>
        <p>Ships to the United States.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="font-display text-xl">{title}</p>
      <ul className="mt-4 space-y-2.5 text-[15px] text-ink/75">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="hover:text-rose">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
