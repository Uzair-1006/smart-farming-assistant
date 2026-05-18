"use client";

import { FaChartLine, FaCheckCircle, FaCloudSun, FaSeedling } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function SolutionFlow() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: <FaSeedling size={30} className="text-[#1f6f43]" />,
      title: t("flowStep1Title"),
      description: t("flowStep1Desc"),
    },
    {
      icon: <FaCloudSun size={30} className="text-[#1f6f43]" />,
      title: t("flowStep2Title"),
      description: t("flowStep2Desc"),
    },
    {
      icon: <FaChartLine size={30} className="text-[#1f6f43]" />,
      title: t("flowStep3Title"),
      description: t("flowStep3Desc"),
    },
    {
      icon: <FaCheckCircle size={30} className="text-[#1f6f43]" />,
      title: t("flowStep4Title"),
      description: t("flowStep4Desc"),
    },
  ];

  return (
    <section id="solution" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p className="text-center text-sm font-black uppercase tracking-[0.2em] text-[#7b6a35]">
          MVP pipeline
        </p>
        <h2 className="mx-auto mt-3 max-w-3xl text-center text-4xl font-black tracking-tight text-[#143321] md:text-5xl">
          {t("solutionFlowTitle")}
        </h2>

        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="rounded-3xl border border-[#e6dcc8] bg-[#f7f3e8] p-6">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                {step.icon}
              </div>
              <p className="mb-3 text-sm font-black text-[#7b6a35]">Step {index + 1}</p>
              <h3 className="mb-3 text-xl font-black text-[#143321]">{step.title}</h3>
              <p className="leading-7 text-[#31523d]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
