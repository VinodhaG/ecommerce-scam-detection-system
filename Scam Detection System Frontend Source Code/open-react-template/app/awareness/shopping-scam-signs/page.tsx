import Image from "next/image";
import ScamSignsImage from "@/public/images/shopping-scam-signs1.jpeg";

export default function ShoppingScamSigns() {
  return (
    <section className="min-h-screen py-16 px-6 sm:px-12 bg-gray-950 text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-indigo-300">
          Common Red Flags in Scam Shopping Sites
        </h1>

        {/* Intro */}
        <p className="text-lg text-indigo-100 leading-relaxed mb-4">
          Scam websites are becoming more convincing—but they still leave clues. Identifying these red flags can prevent you from falling victim to fake stores, shady sellers, or phishing schemes.
        </p>
        <p className="text-lg text-indigo-100 leading-relaxed mb-8">
          Always approach unfamiliar online stores with caution. Look out for these warning signs before making a purchase or sharing personal information.
        </p>

        {/* Red Flag Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
            <h2 className="text-xl font-semibold text-indigo-300 mb-2">🚩 Too-Good-To-Be-True Discounts</h2>
            <p className="text-indigo-100">
              Fake websites often advertise outrageous deals like "90% OFF" or "Buy 1 Get 3 Free" to attract impulse buyers. These are meant to lure you before you check legitimacy.
            </p>
          </div>

          <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
            <h2 className="text-xl font-semibold text-indigo-300 mb-2">🚩 Suspicious Domain Names</h2>
            <p className="text-indigo-100">
              Domains with odd extensions like <code>.xyz</code>, <code>.store</code>, or <code>.top</code> are commonly used for fake shopping sites. Check for misspelled brand names or strange URLs.
            </p>
          </div>

          <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
            <h2 className="text-xl font-semibold text-indigo-300 mb-2">🚩 Poor Grammar and Low-Quality Images</h2>
            <p className="text-indigo-100">
              Scam sites are often filled with typos, bad English, and blurry or stolen images. Legitimate businesses take time to maintain clean, polished product content.
            </p>
          </div>

          <div className="bg-gray-900 rounded-xl p-5 shadow-lg">
            <h2 className="text-xl font-semibold text-indigo-300 mb-2">🚩 No Return Policy or Fake Contact Info</h2>
            <p className="text-indigo-100">
              If the site hides or avoids publishing a refund policy, or if the contact form leads nowhere, it’s a major warning. Most fake stores offer no way to reach them after purchase.
            </p>
          </div>
        </div>

        {/* Spot-Check Advice */}
        <div className="bg-indigo-800/20 rounded-xl p-6 mt-12">
          <h3 className="text-xl font-semibold text-indigo-200 mb-2">🕵️ Spot-Check the Website</h3>
          <ul className="list-disc list-inside space-y-2 text-indigo-100 text-[17px]">
            <li>Search the website name + “scam” on Google.</li>
            <li>Check for reviews or complaints on Trustpilot or ScamAdviser.</li>
            <li>Run a WHOIS lookup to see if the site was registered recently.</li>
            <li>Check if the website has a valid SSL (https://) certificate.</li>
            <li>Look for a real address or customer support number—verify it!</li>
          </ul>
        </div>

        {/* How to Stay Safe */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-indigo-300 mb-4">🛡️ How to Stay Safe</h3>
          <p className="text-indigo-100 text-lg mb-3">
            If you're unsure about a shopping site:
          </p>
          <ul className="list-disc list-inside space-y-2 text-indigo-100 text-[17px]">
            <li>Use well-known marketplaces like Lazada, Shopee, or Amazon instead.</li>
            <li>Avoid bank transfers—use secure payment methods like credit cards or PayPal.</li>
            <li>Set up alerts on your banking app to monitor suspicious transactions.</li>
            <li>Use scam checkers or browser extensions that flag shady websites.</li>
          </ul>
        </div>

<div className="mt-10 text-center">
  <p className="text-indigo-100 text-lg">
    For more information, click this link:{" "}
    <a
      href="https://www.wellsfargo.com/privacy-security/fraud/bank-scams/online-shopping-scams/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-indigo-400 underline hover:text-indigo-200"
    >
      Visit Wells Fargo
    </a>
  </p>
</div>

        {/* Ending Visual */}
        <div className="mt-12 flex justify-center">
          <Image
            src={ScamSignsImage}
            width={700}
            height={500}
            alt="Common scam signs awareness"
            className="rounded-xl shadow-2xl border border-indigo-400/20"
          />
        </div>
      </div>
    </section>
  );
}