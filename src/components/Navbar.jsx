"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { YoutubeIcon } from "./BrandIcons";
import { navLinks } from "@/data/content";

export default function Navbar({ channel }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  function handleLinkClick(e, href) {
    if (href && href.startsWith("#")) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) target.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", window.location.pathname);
    }
    setOpen(false);
  }

  return (
    <nav className={`gj-navbar ${scrolled ? "gj-scrolled" : ""}`} id="mainNavbar">
      <div className="container gj-navbar-inner">
        <a className="gj-brand" href="#hero" onClick={(e) => handleLinkClick(e, "#hero")}>
          {/* <span className="gj-brand-mark"> */}
            <Image
              src="/images/gj_logo.png"
              alt="Gyan Journey logo"
              width={32}
              height={32}
            />
          {/* </span> */}
          {channel.name}
        </a>

        <button
          className="gj-nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`gj-nav-collapse ${open ? "gj-open" : ""}`}>
          <ul className="gj-nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={channel.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn gj-btn-primary btn-sm"
                onClick={handleLinkClick}
              >
                Subscribe
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
