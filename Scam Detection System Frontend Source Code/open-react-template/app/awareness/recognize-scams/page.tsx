import Image from "next/image";
import RecognizeImage from "@/public/images/recognize-scam1.jpg";

export default function RecognizeScams() {
  return (
    <section className="min-h-screen py-16 px-6 sm:px-12 bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto space-y-12">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-indigo-300">
            How to Recognize Fake Shopping Sites
          </h1>
          <p className="text-lg text-indigo-100 mb-4">
            Scam websites are built to look convincing but contain subtle (and sometimes obvious) signs that something is off. Learning to spot these red flags can protect your personal data and hard-earned money.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-semibold text-indigo-200 mb-2">Too Good to Be True</h3>
            <p className="text-indigo-100 text-sm">
              Sites offering unrealistic discounts (e.g., "90% off iPhones!") are usually baiting you into fast decisions.
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-semibold text-indigo-200 mb-2">Suspicious URLs</h3>
            <p className="text-indigo-100 text-sm">
              Look out for strange domain names ending in <code>.xyz</code>, <code>.top</code>, or with odd spellings like <code>amaz0n.shop</code>.
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-semibold text-indigo-200 mb-2">Fake Reviews & Testimonials</h3>
            <p className="text-indigo-100 text-sm">
              Many scam sites copy-paste fake reviews filled with generic praise and poor grammar.
            </p>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg shadow-inner">
          <h2 className="text-2xl font-bold text-indigo-300 mb-4">Legit Sites Usually Have:</h2>
          <ul className="list-disc list-inside space-y-2 text-indigo-100 text-base">
            <li>HTTPS security padlock</li>
            <li>Clearly written refund/return policies</li>
            <li>Responsive customer service channels</li>
            <li>Verified reviews on third-party platforms (e.g. Trustpilot)</li>
            <li>Physical business addresses and valid contact info</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-indigo-300">What to Do If You're Unsure</h2>
          <p className="text-indigo-100">
            Use tools like Google Safe Browsing, WHOIS domain lookups, or scam-checking platforms like PhishTank and ScamAdviser. Trust your instincts — if something feels wrong, don’t proceed.
          </p>
        </div>

<div className="mt-10 text-center">
  <p className="text-indigo-100 text-lg">
    For more information, click this link:{" "}
    <a
      href="https://www.sunlifemalaysia.com/life-moments/bright-facts/5-tips-for-safe-online-shopping-and-avoiding-scams-788da4173d0e3e68850fd3f536baf961/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-indigo-400 underline hover:text-indigo-200"
    >
      Visit SunLife Malaysia
    </a>
  </p>
</div>

        <Image
          src={RecognizeImage}
          width={600}
          height={300}
          alt="Scam recognition illustration"
          className="rounded-xl mx-auto shadow-2xl border border-indigo-700"
        />
      </div>
    </section>
  );
}
