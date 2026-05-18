"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { navItems } from "../content";

export default function Navbar() {
  const pathname = usePathname();
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-[#d8cfbd] bg-[#fbf8ef]/92 text-[#14251a] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#123220] text-[#f5c84b] shadow-sm">
            <Leaf className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-base font-black tracking-tight">Kisan FieldOS</span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#7a6644]">
              Smart Farming MVP
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-black transition ${
                  active
                    ? "bg-[#123220] text-white"
                    : "text-[#3d4d37] hover:bg-[#eadfc9] hover:text-[#14251a]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {["en", "hi", "te"].map((lang) => (
            <button
              key={lang}
              onClick={() => changeLanguage(lang)}
              className={`h-9 rounded-full px-3 text-xs font-black transition ${
                i18n.language === lang
                  ? "bg-[#d94f2b] text-white"
                  : "bg-white text-[#49583f] hover:bg-[#f0e7d3]"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-xl bg-[#123220] text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#d8cfbd] bg-[#fbf8ef] px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 font-black ${
                  pathname === item.href ? "bg-[#123220] text-white" : "bg-white text-[#263822]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              {["en", "hi", "te"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLanguage(lang)}
                  className="flex-1 rounded-xl bg-[#eadfc9] px-3 py-2 text-sm font-black text-[#263822]"
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
