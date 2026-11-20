"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  { label: "Free Blueprints", href: `${SITE.appUrl}/directory`, external: true },
  { label: "MCP and agents", href: "/#setup", external: false },
  { label: "Publish", href: "/#publish", external: false },
  { label: "Categories", href: "/#categories", external: false },
  { label: "Pricing", href: "/pricing", external: false },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none px-4 pt-3 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "max-w-[960px] rounded-full border border-black/[0.08] bg-white/80 px-4 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.09)] backdrop-blur-xl sm:px-5"
            : "max-w-6xl rounded-full border border-transparent bg-transparent px-3 py-2.5 sm:px-4"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label="Promptally home"
        >
          <span className="transition-transform duration-200 group-hover:scale-105">
            <BrandMark size={28} />
          </span>
          <span className="text-[20px] font-bold tracking-[-0.03em] text-[#f28c28]">
            promptally
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 whitespace-nowrap text-[14px] font-normal text-[#2f3032]"
        >
          {NAV_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-[#f28c28]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-[#f28c28]"
              >
                {item.label}
              </Link>
            )
          )}

          <a
            href={SITE.appUrl}
            className="rounded-full border border-black/[0.09] bg-white px-4 py-1.5 text-[13.5px] font-semibold text-[#16161a] shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:border-[#f4b56a] hover:text-[#d66f0f]"
          >
            Open web app
          </a>

          {scrolled && (
            <Link
              href="/pricing"
              className="cta-pill-saffron inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13.5px] font-bold text-white"
            >
              <span>Get Pro</span>
              <span aria-hidden="true" className="text-[10px]">
                ▶
              </span>
            </Link>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#16161a] shadow-sm"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-md rounded-3xl border border-black/[0.08] bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3 text-[15px] font-medium text-[#2f3032]">
            {NAV_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-[#fff8ef] hover:text-[#d66f0f]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-[#fff8ef] hover:text-[#d66f0f]"
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-black/[0.06] pt-3">
              <a
                href={SITE.appUrl}
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-black/[0.1] bg-white px-4 py-2 text-center text-sm font-semibold text-[#16161a]"
              >
                Open web app
              </a>
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="cta-pill-saffron rounded-full px-4 py-2 text-center text-sm font-bold text-white"
              >
                Get Pro ▶
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

