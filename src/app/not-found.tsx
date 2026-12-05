import Link from "next/link";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <section className="border-b border-rule">
      <div className="container-page py-16 md:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="eyebrow text-saffron">404 · Page not found</p>
            <p
              aria-hidden="true"
              className="mt-6 pb-4 font-display text-[clamp(7rem,18vw,13rem)] leading-[0.78] tracking-[-0.06em] text-saffron/20 md:pb-8"
            >
              404
            </p>
            <h1 className="display-lg">
              This page has wandered off.
            </h1>
            <p className="lede mt-5 max-w-xl">
              The link may be old, or the page may have moved. The work itself
              is still here.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-solid">
                Back to the beginning
              </Link>
              <Link href="/programs" className="btn btn-outline">
                See the programmes
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="eyebrow text-ink-soft">Where to go</p>
            <ul className="mt-4 border-t border-rule">
              {LINKS.map((link) => (
                <li key={link.href} className="border-b border-rule py-3">
                  <Link
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-saffron"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
