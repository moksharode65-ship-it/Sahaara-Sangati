"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { NAV_LINKS, ORG } from "@/data/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const menu = menuRef.current;
    const focusable = menu
      ? Array.from(
          menu.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    focusable[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === toggleRef.current) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="h-1 bg-flame" aria-hidden="true" />

      <div className="bg-forest text-paper/80">
        <div className="container-page flex h-8 items-center justify-between gap-4 text-[9px] uppercase tracking-[0.16em]">
          <p className="truncate">Naigaon · Vasai · Nallasopara · Chandansar · Virar</p>
          <p className="hidden shrink-0 sm:block">
            Reg. No. {ORG.registration} · 80G since 2016
          </p>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-paper">
        <div className="container-page flex h-[72px] items-center justify-between gap-4 xl:gap-6">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex min-w-0 items-center gap-3"
            aria-label="Sahaara Sangati — home"
          >
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={640}
              height={665}
              sizes="(min-width: 640px) 48px, 44px"
              priority
              className="h-11 w-auto shrink-0 border-2 border-ink bg-cream object-contain sm:h-12"
            />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-[1.3rem] tracking-[-0.02em] sm:text-[1.4rem]">
                Sahaara <span className="text-leaf">Sangati</span>
              </span>
              <span className="mt-1 hidden text-[8px] uppercase tracking-[0.23em] text-ink-soft sm:block lg:hidden xl:block">
                We dream · we care · we share
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-3 lg:flex xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap border-b-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors hover:text-saffron ${
                    active
                      ? "border-flame text-saffron"
                      : "border-transparent text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/donate"
              onClick={() => setOpen(false)}
              className="btn btn-solid hidden sm:inline-flex"
            >
              Donate
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center border-2 border-ink bg-cream text-ink shadow-[3px_3px_0_var(--color-flame)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_var(--color-ink)] lg:hidden"
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 h-px w-5 bg-ink transition-transform ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-5 bg-ink transition-transform ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          ref={menuRef}
          className="fixed inset-x-0 bottom-0 top-[110px] z-40 overflow-y-auto border-t-2 border-ink bg-paper lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page py-8">
            <p className="eyebrow text-ink-soft">Menu</p>
            <ul className="mt-6 border-t border-rule">
              {NAV_LINKS.map((link, index) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href} className="border-b border-rule">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[10px] font-semibold text-saffron">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-3xl tracking-[-0.02em] ${
                            active ? "text-saffron" : "text-ink"
                          }`}
                        >
                          {link.label}
                        </span>
                      </span>
                      <span aria-hidden="true" className="text-ink-soft">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/get-support"
              onClick={() => setOpen(false)}
              className="mt-6 flex items-center justify-between gap-4 border-2 border-ink bg-cream px-4 py-3 shadow-[4px_4px_0_var(--color-leaf)]"
            >
              <span>
                <span className="block text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                  For families
                </span>
                <span className="mt-1 block font-display text-xl tracking-[-0.02em]">
                  Get support
                </span>
              </span>
              <span aria-hidden="true" className="text-ink-soft">
                →
              </span>
            </Link>

            <div className="mt-8 flex flex-col gap-4">
              <Link
                href="/donate"
                onClick={() => setOpen(false)}
                className="btn btn-solid w-full"
              >
                Donate
              </Link>
              <a
                href={`mailto:${ORG.email}`}
                className="text-sm text-ink-soft underline decoration-rule underline-offset-4"
              >
                {ORG.email}
              </a>
            </div>

            <p className="mt-10 text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              Reg. No. {ORG.registration} · Trust registered 2011 · 80G since 2016
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
