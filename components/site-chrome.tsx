"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["About", "/about"],
  ["Our companies", "/companies"],
  ["Capabilities", "/capabilities"],
  ["Innovation", "/innovation"],
  ["Careers", "/careers"]
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 28);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="InnoCode Technologies Group home" onClick={() => setOpen(false)}>
          <Image className="brand-logo" src="/innocode-logo.webp" alt="InnoCode Technologies — Intelligent Business Systems" width={104} height={104} priority />
        </Link>
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>Let&apos;s talk <ArrowUpRight size={15} /></Link>
        </nav>
        <button className="mobile-menu" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="footer-logo-link" aria-label="InnoCode Technologies Group home">
            <Image src="/innocode-logo.webp" alt="InnoCode Technologies — Intelligent Business Systems" width={112} height={112} />
          </Link>
          <p className="footer-statement">Building intelligent businesses.<br/>Engineering what&apos;s next.</p>
        </div>
        <div className="footer-links">
          <div><b>Explore</b><Link href="/about">About us</Link><Link href="/companies">Our companies</Link><Link href="/capabilities">Capabilities</Link></div>
          <div><b>Connect</b><Link href="/careers">Careers</Link><Link href="/contact">Contact</Link><a href="mailto:innocodetechnologies@gmail.com">Email us</a></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} InnoCode Technologies Group. All rights reserved.</span><span>South Africa · Building for the world</span></div>
    </footer>
  );
}
