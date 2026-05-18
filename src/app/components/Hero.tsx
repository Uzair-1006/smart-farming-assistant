"use client";

import { ArrowRight, Clock, MapPinned, Sprout } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <section className="relative overflow-hidden bg-[#143321]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url('/background3.jpg')" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,51,33,0.96),rgba(20,51,33,0.72),rgba(20,51,33,0.24))]" />

      <div className="relative z-10 mx-auto grid min-h-[82vh] max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-[1.08fr_0.92fr] md:px-10">
        <div className="text-center md:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-[#f7f3e8]">
            <Clock className="h-4 w-4" />
            10-12 hour MVP for Make for Madanapalle Makathon
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#efe8d5] md:text-xl">
            {t("heroSubtitle")} Built to turn a farmer&apos;s city, soil CSV,
            and current climate into practical crop choices.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <button
              onClick={() => router.push("/recommendations")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f3c548] px-7 py-4 font-black text-[#143321] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#ffd966]"
            >
              {t("Get Started")}
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() =>
                document.getElementById("solution")?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full border border-white/35 bg-white/10 px-7 py-4 font-black text-white backdrop-blur transition hover:bg-white/20"
            >
              MVP Flow
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md rounded-[2rem] border border-white/20 bg-[#f7f3e8]/95 p-5 shadow-2xl">
          <div className="rounded-[1.5rem] bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-black uppercase tracking-[0.18em] text-[#6e7d4f]">
                Field snapshot
              </span>
              <MapPinned className="h-5 w-5 text-[#1f6f43]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Soil CSV", "Weather", "AI crops", "Local language"].map((item) => (
                <div key={item} className="rounded-2xl border border-[#e6dcc8] bg-[#faf7ed] p-4">
                  <Sprout className="mb-3 h-5 w-5 text-[#1f6f43]" />
                  <p className="text-sm font-black text-[#143321]">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-[#143321] p-4 text-white">
              <p className="text-sm font-bold text-[#f3c548]">Demo-ready result</p>
              <p className="mt-2 text-2xl font-black">Top crops + reasons in seconds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
