"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Our Impact" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact Us" },
  { href: "/board", label: "Board Members" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors">
              <Image 
                src="/logo.png" 
                alt="Sahaara Sangati Logo"
                fill
                className="object-cover"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1593113563332-e147ce3edca5?auto=format&fit=crop&q=80&w=200&h=200";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-widest uppercase text-foreground">Sahaara Sangati</span>
              <span className="text-[10px] tracking-wider text-muted-foreground uppercase hidden sm:block">We Dream We Care We Share</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${pathname === link.href ? "text-primary" : "text-foreground/80"}`}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="/donate"
              className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,153,51,0.3)]"
            >
              Donate Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-4 pt-2 pb-6 space-y-2 shadow-xl">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium ${pathname === link.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-white/5"}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              onClick={() => setIsOpen(false)}
              className="block mt-4 px-4 py-3 text-center rounded-lg bg-primary text-primary-foreground font-semibold"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
