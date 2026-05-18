"use client";

import { FaCloudSun, FaHandsHelping, FaSeedling } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function AboutInteractive() {
  const { t } = useTranslation();

  const points = [
    {
      icon: <FaSeedling size={28} className="text-[#1f6f43]" />,
      text: t("painPoint1"),
    },
    {
      icon: <FaCloudSun size={28} className="text-[#1f6f43]" />,
      text: t("painPoint2"),
    },
    {
      icon: <FaHandsHelping size={28} className="text-[#1f6f43]" />,
      text: t("painPoint3"),
    },
  ];

  return (
    <section className="bg-[#f7f3e8] py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 md:flex-row md:px-10">
        <div className="flex justify-center md:w-1/2">
          <img
            src="/background.jpg"
            alt="Farm field used to represent Smart Farming Assistant"
            className="aspect-[4/3] w-full max-w-[460px] rounded-[1.5rem] object-cover shadow-2xl shadow-[#143321]/15"
          />
        </div>

        <div className="space-y-6 text-center md:w-1/2 md:text-left">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#7b6a35]">
            Problem focus
          </p>
          <h2 className="text-4xl font-black tracking-tight text-[#143321] md:text-5xl">
            {t("aboutTitle")}
          </h2>
          <p className="text-lg leading-8 text-[#31523d] md:text-xl">
            {t("aboutDescription")}
          </p>

          <ul className="space-y-4">
            {points.map((point, index) => (
              <li
                key={index}
                className="flex items-center gap-4 rounded-2xl border border-[#e1d4bd] bg-white p-4 text-left shadow-sm"
              >
                {point.icon}
                <span className="font-semibold text-[#31523d]">{point.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
