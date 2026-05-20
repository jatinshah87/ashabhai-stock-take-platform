"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigationItems } from "@/lib/constants";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 py-4 transition-all duration-300 sm:px-8 ${
        scrolled ? "py-3" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-white/10 bg-[#0d1422]/78 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            : "border-white/10 bg-[#0d1422]/55 backdrop-blur-lg"
        }`}
      >
        <Link href="#home" className="flex items-center py-3">
          <Image
            src="/brand/techaura-logo-white.png"
            alt="Tech Aura"
            width={857}
            height={252}
            className="h-10 w-auto sm:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-200 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#contact"
            className="rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(230,29,37,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(230,29,37,0.45)]"
          >
            Request Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex rounded-full border border-white/10 bg-white/5 p-3 text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="px-2 pt-3 lg:hidden">
          <div className="mx-auto max-w-7xl rounded-[28px] border border-white/10 bg-[#0d1422]/94 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="flex flex-col gap-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,#e61d25,#ff4b52)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(230,29,37,0.35)]"
            >
              Request Quote
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
