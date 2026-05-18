import Link from "next/link";
import { navItems } from "../content";

export default function Footer() {
  return (
    <footer className="bg-[#101f16] text-[#efe5d1]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8 lg:px-10">
        <div>
          <p className="font-black text-white">Kisan FieldOS</p>
          <p className="mt-1 text-sm font-semibold text-[#cfc3ad]">
            Smart Farming Assistant MVP for Make for Madanapalle Makathon
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-bold hover:text-[#f5c84b]">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
