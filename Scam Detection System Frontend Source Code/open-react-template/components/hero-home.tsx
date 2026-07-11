'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import StaticScamImage from "@/public/images/home-static.webp";
import Image from "next/image";

export default function HeroHome() {
  const router = useRouter();
  const [userUrl, setUserUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const parsedUrl = new URL(userUrl.trim());

      // Optional: Check if it's a likely e-commerce site
      // NEW CODE – allows .com, .store, and localhost testing
const allowedDomains = ['.com', '.store', '.shop', 'localhost', '.my'];
const isAllowed = allowedDomains.some(domain => parsedUrl.hostname.includes(domain));

if (!isAllowed) {
  setUrlError('Please enter a valid e-commerce website URL.');
  return;
}

      setUrlError('');
      router.push(`/result?url=${encodeURIComponent(userUrl)}`);
    } catch {
      setUrlError('Invalid URL. Please enter a full URL like https://example.com');
    }
  };

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="pb-12 text-center md:pb-20">
            <h1 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl" data-aos="fade-up">
              AI-Powered Scam Detection for <span className="whitespace-nowrap">E-Commerce</span> Websites
            </h1>
            <div className="mx-auto max-w-3xl">
              <p className="mb-8 text-xl text-indigo-200/65" data-aos="fade-up" data-aos-delay={200}>
                Instantly check if an e-commerce website is legitimate. Stay safe with real-time scam detection and awareness tips.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gradient-to-r from-indigo-400/30 to-purple-400/30 text-white/90 rounded-xl px-6 py-6 mt-4 max-w-4xl mx-auto shadow-lg backdrop-blur-sm border border-indigo-300/30" data-aos="fade-up" data-aos-delay={250}>
                <div className="text-md md:text-lg font-medium leading-relaxed">
                  <p className="text-center md:text-left">
                    ✓ Domain trust & Blacklist Status<br />
                    ✓ Refund policy scanning<br />
                    ✓ Customer review sentiment check<br />
                  </p>
                </div>
                <div className="text-md md:text-lg font-medium leading-relaxed">
                  <p className="text-center md:text-left">
                    ✓ URL & content-based NLP<br />
                    ✓ Real-time API detection<br />
                    ✓ Instant traffic light risk score<br />
                  </p>
                </div>
              </div>

              {/* Input form with validation */}
              <form onSubmit={handleScan} className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center" data-aos="fade-up" data-aos-delay={400}>
                <input
                  type="text"
                  value={userUrl}
                  onChange={(e) => setUserUrl(e.target.value)}
                  placeholder="Enter e-commerce website URL"
                  className={`w-full max-w-md rounded-lg border px-4 py-3 text-black ${urlError ? 'border-red-500' : ''}`}
                />
                <button type="submit" className="btn bg-indigo-600 text-white hover:bg-indigo-700 px-6 py-3 rounded-lg">
                  SCAN NOW
                </button>
              </form>

              {/* Show validation error */}
              {urlError && (
                <p className="text-red-500 mt-2 text-sm text-center sm:text-left">
                  {urlError}
                </p>
              )}
            </div>
          </div>

          {/* Visual */}
          <div className="mt-12 flex justify-center" data-aos="fade-up" data-aos-delay={500}>
            <Image
              src={StaticScamImage}
              width={1104}
              height={576}
              alt="Online scam awareness illustration"
              className="rounded-2xl shadow-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
