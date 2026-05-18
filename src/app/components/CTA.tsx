"use client";

import { useTranslation } from "react-i18next";

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section className="bg-[#143321] py-20">
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center md:px-10">
        <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
          {t("ctaTitle")}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#efe8d5] md:text-xl">
          {t("ctaSubtitle")}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="/recommendations"
            className="rounded-full bg-[#f3c548] px-8 py-4 font-black text-[#143321] shadow-lg transition hover:-translate-y-0.5"
          >
            {t("ctaPrimaryBtn")}
          </a>
          <a
            href="#solution"
            className="rounded-full border border-white/35 px-8 py-4 font-black text-white transition hover:bg-white/10"
          >
            View Flow
          </a>
        </div>
      </div>
    </section>
  );
}
