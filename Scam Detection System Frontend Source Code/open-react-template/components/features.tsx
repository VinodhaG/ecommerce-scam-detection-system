"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import BlurredShapeGray from "@/public/images/blurred-shape-gray.svg";
import BlurredShape from "@/public/images/blurred-shape.svg";
import FeaturesImage from "@/public/images/features.png"; // Replace later with scam banner

type ScamAlert = {
  month: number;
  title: string;
  description: string;
  tips: string[];
  link: string;
};

const scamAlerts: ScamAlert[] = [
  {
    month: 0,
    title: " Chinese New Year Scams",
    description: "Scammers create fake Angpao giveaways or clone eWallet apps.",
    tips: [
      "Don’t scan unknown QR codes on WhatsApp or Telegram.",
      "Avoid eWallet top-up offers from unverified links.",
    ],
    link: "https://www.dbs.com/livemore/money/cny-scams-in-singapore.html",
  },
  {
    month: 3,
    title: " Ramadan & Raya Promo Scams",
    description: "Fake Baju Raya or Ramadan discount voucher disappear after payment.",
    tips: [
      "Buy only from verified platforms with reviews.",
      "Avoid deals that require full payment via bank transfer.",
    ],
    link: "https://lgms.global/hari-raya-online-shopping-scam/",
  },
  {
    month: 7,
    title: " Back-to-School Gadget Scams",
    description: "Fake laptop shops offer huge 'student discounts'.",
    tips: [
      "Double-check refund policy and company registration.",
      "Compare pricing with Shopee or Lazada before buying.",
    ],
    link: "https://us.norton.com/blog/online-scams/back-to-school-scams",
  },
  {
    month: 9,
    title: " 10.10 & 11.11 Fake Sale Pages",
    description: "Lookalike domains copy Shopee, Lazada, and Amazon.",
    tips: [
      "Check URLs carefully before entering card details.",
      "Don’t install apps from unofficial sources.",
    ],
    link: "https://ppim.org.my/shoppers-warned-of-11-11-scams-the-star-10-11-2019/",
  },
  {
    month: 10,
    title: " Black Friday Phishing Sites",
    description: "Massive fake deals appear during Black Friday/Cyber Monday.",
    tips: [
      "Stick to official sites, not IG 'brand clearance' ads.",
      "Watch out for sites demanding bank transfers only.",
    ],
    link: "https://www.cbsnews.com/news/black-friday-phishing-scam-how-to-spot/",
  },
  {
    month: 11,
    title: " Christmas Delivery & Fake Courier Scams",
    description: "Scam SMS or emails pretending to be courier delivery issues.",
    tips: [
      "Never click links in unsolicited delivery messages.",
      "Use tracking via official courier websites only.",
    ],
    link: "https://www.foys.co.uk/news/family/protecting-yourself-from-christmas-scams-and-frauds-a-guide-for-the-festive-season/",
  },
];

export default function Features() {
  const [currentMonth, setCurrentMonth] = useState<number>(0);

  return (
    <section className="relative">
      {/* Background shapes */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 -mt-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShapeGray}
          width={760}
          height={668}
          alt="Blurred shape"
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-80 -translate-x-[120%] opacity-50"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShape}
          width={760}
          height={668}
          alt="Blurred shape"
        />
      </div>

      {/* Section container */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-4 text-center md:pb-12">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-indigo-200/50">
              <span className="inline-flex bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                SCAM ALERTS
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Stay Safe with Seasonal Scam Alerts
            </h2>
            <p className="text-lg text-indigo-200/65">
              Every season brings new scam tactics. From fake festive sales to phishing courier links, stay alert and protect your money online.
            </p>
          </div>

          {/* Image */}
          <div className="flex justify-center pb-4 md:pb-12" data-aos="fade-up">
            <Image
  className="max-w-none rounded-xl border border-indigo-300/10 shadow-2xl"
  src="/images/seasonal-scam-alert.jpeg"
  width={1104}
  height={384}
  alt="Seasonal Scam Banner"
/>

          </div>

          {/* Scam Cards */}
          <div className="mx-auto grid max-w-sm gap-12 sm:max-w-none sm:grid-cols-2 md:gap-x-14 md:gap-y-16 lg:grid-cols-3">
            {scamAlerts.map((alert, idx) => (
              <article
  key={idx}
  className={`p-5 rounded-xl border shadow-lg ${
    alert.month === currentMonth
      ? "border-indigo-400/40 bg-gray-900"
      : "bg-gray-800 border-gray-700/30"
  }`}
>
  <h3 className="mb-2 font-nacelle text-[1.1rem] font-semibold text-indigo-300">
    {alert.title}
  </h3>
  <p className="text-indigo-200/90 text-[0.97rem] mb-3 leading-snug">
    {alert.description}
  </p>
  <a
    href={alert.link}
    target="_blank"
    rel="noopener noreferrer"
    className="text-indigo-400 hover:underline text-[0.95rem] font-medium"
  >
    Learn more →
  </a>
</article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
