"use client";

import "../i18n/config";
import Link from "next/link";
import { ArrowRight, Layers3, MapPinned, MessageSquareWarning } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { roadmap } from "../content";

export default function RoadmapPage() {
  return (
    <div className="min-h-screen bg-[#fbf8ef] text-[#14251a]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#14251a] text-white">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{ backgroundImage: "url('/background3.jpg')" }}
          />
          <div className="absolute inset-0 bg-[#14251a]/75" />
          <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 lg:px-10">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#f5c84b]">
              Future scope
            </p>
            <h1 className="mt-4 max-w-5xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Make the MVP look like a deployable field intelligence platform.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#e7ddc9]">
              The future scope should be visible in the UI because it changes how people judge the
              idea. Offline mode, satellite indicators, expert routing, and season planning show
              that this is built for real rural constraints.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8 lg:px-10">
            {roadmap.map((item) => (
              <article key={item.title} className="border border-[#e5dccb] bg-white p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="bg-[#eef4ea] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#2e7145]">
                    {item.phase}
                  </span>
                  <item.icon className="h-7 w-7 text-[#d94f2b]" />
                </div>
                <h2 className="mt-8 text-3xl font-black">{item.title}</h2>
                <p className="mt-4 text-lg leading-8 text-[#52624c]">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
            <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[#d94f2b]">
                  Bigger product story
                </p>
                <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
                  Future scope should be framed as farmer capability, not feature decoration.
                </h2>
              </div>
              <div className="grid gap-4">
                {[
                  {
                    title: "Offline mode",
                    detail:
                      "The farmer can inspect fields, save observations, and view cached advice without signal.",
                    icon: MapPinned,
                  },
                  {
                    title: "Satellite layer",
                    detail:
                      "The app can detect stress zones and prioritize which fields need attention first.",
                    icon: Layers3,
                  },
                  {
                    title: "Escalation loop",
                    detail:
                      "Repeated or severe issues can be sent to experts with evidence attached.",
                    icon: MessageSquareWarning,
                  },
                ].map((item) => (
                  <div key={item.title} className="grid gap-4 bg-[#fbf8ef] p-5 sm:grid-cols-[auto_1fr]">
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

            <Link
              href="/recommendations"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#14251a] px-7 py-4 font-black text-white"
            >
              Try the current MVP
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
