"use client";

import "./i18n/config";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CloudSun,
  Database,
  Satellite,
  Smartphone,
  WifiOff,
} from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { farmerProblems, mvpFlow, outcomes, roadmap, trustSignals } from "./content";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fbf8ef] text-[#14251a]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#14251a]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-45"
            style={{ backgroundImage: "url('/background3.jpg')" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,37,26,0.98),rgba(20,37,26,0.82),rgba(20,37,26,0.2))]" />
          <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:px-8 lg:px-10">
            <div className="max-w-4xl py-12">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-black text-[#f5c84b]">
                <WifiOff className="h-4 w-4" />
                Designed for real fields, weak networks, and fast crop decisions
              </div>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl">
                One field assistant for soil, weather, crop choice, and next-action guidance.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#efe5d1] md:text-xl">
                Smart Farming Assistant should feel bigger than a crop recommender. It is a
                farmer decision layer: today it combines soil CSV, live weather, and AI; next it
                can work offline, read satellite stress, and route issues to local experts.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/recommendations"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5c84b] px-7 py-4 font-black text-[#14251a] shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#ffdc6d]"
                >
                  Open live demo
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/roadmap"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-4 font-black text-white backdrop-blur transition hover:bg-white/20"
                >
                  See future scope
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -left-4 top-10 h-24 w-24 rounded-3xl bg-[#d94f2b]" />
              <div className="absolute -right-3 bottom-16 h-28 w-28 rounded-full bg-[#5aa6c8]" />
              <div className="relative border border-white/20 bg-[#fbf8ef] p-4 shadow-2xl shadow-black/35">
                <div className="grid gap-3 bg-white p-4">
                  <div className="flex items-center justify-between border-b border-[#e8dec9] pb-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8d6d31]">
                        Field command view
                      </p>
                      <h2 className="mt-1 text-2xl font-black">Madanapalle tomato plot</h2>
                    </div>
                    <Smartphone className="h-7 w-7 text-[#d94f2b]" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Soil CSV", value: "Uploaded", icon: Database },
                      { label: "Weather", value: "Live", icon: CloudSun },
                      { label: "Network", value: "Offline-ready scope", icon: WifiOff },
                      { label: "Satellite", value: "Future layer", icon: Satellite },
                    ].map((item) => (
                      <div key={item.label} className="border border-[#e8dec9] bg-[#fbf8ef] p-4">
                        <item.icon className="h-5 w-5 text-[#2e7145]" />
                        <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-[#7a6644]">
                          {item.label}
                        </p>
                        <p className="mt-1 font-black text-[#14251a]">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#14251a] p-5 text-white">
                    <p className="text-sm font-black text-[#f5c84b]">Recommendation</p>
                    <p className="mt-2 text-3xl font-black">Plant with evidence, not guesswork.</p>
                    <p className="mt-3 text-sm leading-6 text-[#efe5d1]">
                      Output should explain what changed: soil fit, current weather, risk, and
                      the next farmer action.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#ded3bf] bg-[#fbf8ef] py-10">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-3 md:px-8 lg:px-10">
            {trustSignals.map((item) => (
              <div key={item.label} className="border-l-4 border-[#d94f2b] bg-white px-5 py-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#7a6644]">
                  {item.label}
                </p>
                <p className="mt-2 text-xl font-black text-[#14251a]">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[#d94f2b]">
                  The real problem
                </p>
                <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                  Farmers do not need another dashboard. They need a confident next step.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-[#52624c]">
                  Your old UI hinted at this, but it did not fully show the scale: crop choice,
                  weather risk, soil uncertainty, expert scarcity, language barriers, and bad
                  network all collide in one planting decision.
                </p>
              </div>

              <div className="grid gap-4">
                {farmerProblems.map((item) => (
                  <div key={item.title} className="grid gap-4 border border-[#e5dccb] bg-[#fbf8ef] p-5 sm:grid-cols-[auto_1fr]">
                    <span className="grid h-12 w-12 place-items-center bg-[#14251a] text-[#f5c84b]">
                      <item.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-xl font-black">{item.title}</h3>
                      <p className="mt-2 leading-7 text-[#52624c]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#eef4ea] py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[#2e7145]">
                  What the MVP proves
                </p>
                <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-tight md:text-5xl">
                  A working crop-advice loop, not just a concept poster.
                </h2>
              </div>
              <Link href="/mvp" className="inline-flex items-center gap-2 font-black text-[#d94f2b]">
                Explore MVP flow <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {mvpFlow.map((step) => (
                <div key={step.title} className="bg-white p-5 shadow-sm">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-[0.18em] text-[#8d6d31]">
                      {step.label}
                    </span>
                    <step.icon className="h-6 w-6 text-[#2e7145]" />
                  </div>
                  <h3 className="text-xl font-black">{step.title}</h3>
                  <p className="mt-3 leading-7 text-[#52624c]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#14251a] py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8 lg:px-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#f5c84b]">
                Future field platform
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                The roadmap is what makes this feel different.
              </h2>
              <p className="mt-5 text-lg leading-8 text-[#e7ddc9]">
                Offline functionality, satellite soil and crop indicators, local expert routing,
                and seasonal risk planning turn the app from a hackathon demo into a serious
                agricultural operating layer.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {roadmap.map((item) => (
                <div key={item.title} className="border border-white/14 bg-white/8 p-5">
                  <p className="mb-5 inline-flex bg-[#d94f2b] px-3 py-1 text-xs font-black uppercase tracking-[0.16em]">
                    {item.phase}
                  </p>
                  <item.icon className="h-7 w-7 text-[#f5c84b]" />
                  <h3 className="mt-4 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#e7ddc9]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fbf8ef] py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_0.85fr] md:px-8 lg:px-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#d94f2b]">
                Why it matters
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                Show the judges a system that can grow from demo to deployment.
              </h2>
            </div>
            <div className="grid gap-3">
              {outcomes.map((item) => (
                <div key={item} className="flex gap-3 border border-[#e5dccb] bg-white p-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#2e7145]" />
                  <p className="font-bold leading-7 text-[#35452f]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
