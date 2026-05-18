"use client";

import "../i18n/config";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSpreadsheet, Gauge, TerminalSquare } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { demoHighlights, mvpFlow } from "../content";

export default function MvpPage() {
  return (
    <div className="min-h-screen bg-[#fbf8ef] text-[#14251a]">
      <Navbar />
      <main>
        <section className="bg-[#eef4ea]">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-10">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#2e7145]">
              Working MVP
            </p>
            <div className="mt-4 grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
              <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
                From field data to crop guidance in one loop.
              </h1>
              <p className="text-lg leading-8 text-[#52624c]">
                This page makes the build look credible: not a vague AI promise, but a visible
                input, context, reasoning, and output pipeline.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
            <div className="grid gap-4 md:grid-cols-4">
              {mvpFlow.map((step, index) => (
                <article key={step.title} className="relative border border-[#e5dccb] bg-[#fbf8ef] p-6">
                  <span className="absolute right-4 top-4 text-5xl font-black text-[#eadfc9]">
                    0{index + 1}
                  </span>
                  <step.icon className="relative h-7 w-7 text-[#d94f2b]" />
                  <p className="relative mt-8 text-xs font-black uppercase tracking-[0.18em] text-[#8d6d31]">
                    {step.label}
                  </p>
                  <h2 className="relative mt-2 text-2xl font-black">{step.title}</h2>
                  <p className="relative mt-4 leading-7 text-[#52624c]">{step.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#14251a] py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.85fr_1.15fr] md:px-8 lg:px-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#f5c84b]">
                Product surface
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                The demo should feel like a field console.
              </h2>
              <p className="mt-5 text-lg leading-8 text-[#e7ddc9]">
                Users should immediately understand what data goes in, what intelligence is added,
                and what action comes out.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {demoHighlights.map((item) => (
                <article key={item.title} className="border border-white/14 bg-white/8 p-5">
                  <item.icon className="h-7 w-7 text-[#f5c84b]" />
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#e7ddc9]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-3 md:px-8 lg:px-10">
            {[
              {
                title: "Evidence capture",
                detail: "City, weather, and uploaded soil data are preserved as the basis for guidance.",
                icon: FileSpreadsheet,
              },
              {
                title: "Fast diagnosis",
                detail: "The interface makes uncertainty visible before a farmer commits to sowing.",
                icon: Gauge,
              },
              {
                title: "Hackathon proof",
                detail: "The implementation has a live recommendation route connected to an AI API.",
                icon: TerminalSquare,
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 shadow-sm">
                <item.icon className="h-7 w-7 text-[#2e7145]" />
                <h2 className="mt-6 text-2xl font-black">{item.title}</h2>
                <p className="mt-3 leading-7 text-[#52624c]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#d94f2b] py-14 text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-center md:px-8 lg:px-10">
            <div>
              <p className="flex items-center gap-2 font-black">
                <CheckCircle2 className="h-5 w-5" />
                Ready to test the current build
              </p>
              <h2 className="mt-2 text-3xl font-black">Run the live crop recommendation flow.</h2>
            </div>
            <Link
              href="/recommendations"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-[#14251a]"
            >
              Open demo
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
