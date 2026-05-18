"use client";

import "../i18n/config";
import Link from "next/link";
import { ArrowRight, IndianRupee, SignalLow, UsersRound } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { farmerProblems, outcomes } from "../content";

export default function ProblemPage() {
  return (
    <div className="min-h-screen bg-[#fbf8ef] text-[#14251a]">
      <Navbar />
      <main>
        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[0.95fr_1.05fr] md:px-8 lg:px-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#d94f2b]">
                Problem statement
              </p>
              <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight md:text-7xl">
                One wrong crop decision can damage an entire season.
              </h1>
              <p className="mt-6 text-lg leading-8 text-[#52624c]">
                The app should make this painfully clear: farmers are not just choosing crops.
                They are managing debt, water, soil health, weather volatility, market pressure,
                and limited expert access.
              </p>
            </div>

            <div
              className="min-h-[460px] bg-cover bg-center"
              style={{ backgroundImage: "url('/background.jpg')" }}
              aria-label="Farm field"
            />
          </div>
        </section>

        <section className="bg-[#14251a] py-16 text-white">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-3 md:px-8 lg:px-10">
            {[
              {
                label: "Financial pressure",
                value: "Inputs are bought before certainty",
                icon: IndianRupee,
              },
              {
                label: "Expert gap",
                value: "Advice is not always nearby",
                icon: UsersRound,
              },
              {
                label: "Field reality",
                value: "Network fails at the point of work",
                icon: SignalLow,
              },
            ].map((item) => (
              <div key={item.label} className="border border-white/14 bg-white/8 p-6">
                <item.icon className="h-7 w-7 text-[#f5c84b]" />
                <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-[#f5c84b]">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-black">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
            <div className="grid gap-4 lg:grid-cols-3">
              {farmerProblems.map((item) => (
                <article key={item.title} className="border border-[#e5dccb] bg-white p-6">
                  <span className="grid h-12 w-12 place-items-center bg-[#eef4ea] text-[#2e7145]">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <h2 className="mt-8 text-2xl font-black">{item.title}</h2>
                  <p className="mt-4 leading-7 text-[#52624c]">{item.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-4 border-t border-[#ded3bf] pt-10 md:grid-cols-2">
              {outcomes.map((item) => (
                <p key={item} className="bg-[#eef4ea] p-5 text-lg font-black leading-8">
                  {item}
                </p>
              ))}
            </div>

            <Link
              href="/mvp"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#d94f2b] px-7 py-4 font-black text-white"
            >
              See how the MVP responds
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
