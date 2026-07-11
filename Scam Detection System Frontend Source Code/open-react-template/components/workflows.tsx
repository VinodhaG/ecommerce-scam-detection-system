import Image from "next/image";
import RecognizeScamsImg from "@/public/images/recognize-scams.jpg";
import HowScamsWorkImg from "@/public/images/how-scams-work.avif";
import CommonScamSignsImg from "@/public/images/common-scam-signs.jpg";
import Spotlight from "@/components/spotlight";

export default function Workflows() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-20">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-indigo-200/50">
              <span className="inline-flex bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                SCAM AWARENESS
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              You've scanned a website for vulnerabilities, now take the next step!
            </h2>
            <p className="text-lg text-indigo-200/65">
              Learn how scams work, how to spot red flags, and protect yourself from falling victim to fake shopping websites.
            </p>
          </div>

          {/* Spotlight items */}
          <Spotlight className="group mx-auto grid max-w-sm items-start gap-6 lg:max-w-none lg:grid-cols-3">
            {/* Card 1 */}
            <a
              href="/awareness/recognize-scams"
              className="group/card relative h-full overflow-hidden rounded-2xl bg-gray-800 p-px group-hover:before:opacity-100 hover:after:opacity-20"
            >
              <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-gray-950">
                {/* Arrow */}
                <div className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-gray-700/50 bg-gray-800/65 text-gray-200 opacity-0 transition-opacity group-hover/card:opacity-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width={9} height={8} fill="none">
                    <path fill="#F4F4F5" d="m4.92 8-.787-.763 2.733-2.68H0V3.443h6.866L4.133.767 4.92 0 9 4 4.92 8Z" />
                  </svg>
                </div>
                <Image className="inline-flex" src={RecognizeScamsImg} width={350} height={288} alt="Recognize Scams" />
                <div className="p-6">
                  <div className="mb-3">
                    <span className="btn-sm relative rounded-full bg-gray-800/40 px-2.5 py-0.5 text-xs font-normal">
                      <span className="bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent text-sm font-semibold">
                        Recognize Scams
                      </span>
                    </span>
                  </div>
                 <p className="text-indigo-200/80 text-[15.5px] leading-relaxed font-medium">
                    Learn how to identify fake shopping sites and shady domains.
                  </p>
                </div>
              </div>
            </a>

            {/* Card 2 */}
            <a
              href="/awareness/how-scams-work"
              className="group/card relative h-full overflow-hidden rounded-2xl bg-gray-800 p-px group-hover:before:opacity-100 hover:after:opacity-20"
            >
              <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-gray-950">
                <div className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-gray-700/50 bg-gray-800/65 text-gray-200 opacity-0 transition-opacity group-hover/card:opacity-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width={9} height={8} fill="none">
                    <path fill="#F4F4F5" d="m4.92 8-.787-.763 2.733-2.68H0V3.443h6.866L4.133.767 4.92 0 9 4 4.92 8Z" />
                  </svg>
                </div>
                <Image className="inline-flex" src={HowScamsWorkImg} width={350} height={288} alt="How Scams Work" />
                <div className="p-6">
                  <div className="mb-3">
                    <span className="btn-sm relative rounded-full bg-gray-800/40 px-2.5 py-0.5 text-xs font-normal">
                      <span className="bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent text-sm font-semibold">
                        How Scams Work
                      </span>
                    </span>
                  </div>
                  <p className="text-indigo-200/80 text-[15.5px] leading-relaxed font-medium">
                    Understand how e-commerce scams trap and manipulate victims.
                  </p>
                </div>
              </div>
            </a>

            {/* Card 3 */}
            <a
              href="/awareness/shopping-scam-signs"
              className="group/card relative h-full overflow-hidden rounded-2xl bg-gray-800 p-px group-hover:before:opacity-100 hover:after:opacity-20"
            >
              <div className="relative z-20 h-full overflow-hidden rounded-[inherit] bg-gray-950">
                <div className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-gray-700/50 bg-gray-800/65 text-gray-200 opacity-0 transition-opacity group-hover/card:opacity-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width={9} height={8} fill="none">
                    <path fill="#F4F4F5" d="m4.92 8-.787-.763 2.733-2.68H0V3.443h6.866L4.133.767 4.92 0 9 4 4.92 8Z" />
                  </svg>
                </div>
                <Image className="inline-flex" src={CommonScamSignsImg} width={350} height={288} alt="Common Scam Signs" />
                <div className="p-6">
                  <div className="mb-3">
                    <span className="btn-sm relative rounded-full bg-gray-800/40 px-2.5 py-0.5 text-xs font-normal">
                      <span className="bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent text-sm font-semibold">
                        Common Scam Signs
                      </span>
                    </span>
                  </div>
                  <p className="text-indigo-200/80 text-[15.5px] leading-relaxed font-medium">
                    Explore top red flags in refund policies, pricing, and branding.
                  </p>
                </div>
              </div>
            </a>
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
