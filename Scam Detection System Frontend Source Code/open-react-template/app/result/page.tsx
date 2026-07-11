'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import jsPDF from 'jspdf';

type ScanResult = {
  url: string;
  blacklist_status: string;
  proceeded_with: string;
  risk_level: string;
  scam_score: number;
  tfidf_prediction: string;
  confidence_score: number;
  scam_keywords_triggered: string[] | string;
  reasons: string[];
  tips?: string;
};

// Strip emojis/unicode for PDF
const sanitizeText = (text: string) =>
  text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '');

function generateFrontendTip(prediction: string, keywords: string[], score: number): string {
  const kws = Array.isArray(keywords) ? keywords.map((kw) => kw.toLowerCase()) : [];

  if (kws.includes("90% off") && kws.includes("no refund")) return "🚫 Do not purchase from sites that promise 90% OFF and no return policy.";
  if (kws.some(kw => ["flash deal", "limited drop"].includes(kw))) return "⚠️ Watch out for fake urgency tactics like flash deals or limited drops.";
  if (kws.some(kw => ["identical to", "just like", "looks like"].includes(kw))) return "⚠️ Be cautious of products mimicking branded items.";
  if (kws.some(kw => ["no refund", "non-refundable", "no cancellations"].includes(kw))) return "⚠️ Avoid sites that don’t allow refunds or cancellations.";
  if (score >= 0.8) return "🚫 High scam risk detected. Avoid this site entirely.";
  if (score >= 0.5) return "⚠️ Moderate risk. Review refund policy and customer reviews carefully.";
  if (prediction === "legit" && score < 0.4) return "✅ This site appears safe, but always double-check seller details and payment safety.";

  return "⚠️ Proceed with caution. Check refund policy, product reviews, and contact details before purchasing.";
}

export default function ResultPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlToScan = searchParams.get('url');
  const [result, setResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [scanTriggered, setScanTriggered] = useState(false);

  useEffect(() => {
    if (!urlToScan || scanTriggered) return;
    setScanTriggered(true);

    fetch('http://127.0.0.1:8000/full-scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: urlToScan }),
    })
      .then((res) => res.json())
      .then((data) => {
        const keywordsArray = Array.isArray(data.scam_keywords_triggered)
          ? data.scam_keywords_triggered
          : (data.scam_keywords_triggered?.split(',').map((k: string) => k.trim()) || []);

        const safeScore = typeof data.scam_score === 'number' ? data.scam_score : 0;
        const safePrediction = typeof data.tfidf_prediction === 'string' ? data.tfidf_prediction : 'N/A';
        const safeProceeded = typeof data.proceeded_with === 'string' ? data.proceeded_with : 'Blocked by Threat Intelligence';

        const tip = data.tips || generateFrontendTip(safePrediction, keywordsArray, safeScore);
        setResult({ ...data, proceeded_with: safeProceeded, tips: tip });
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching scan result:', err);
        setLoading(false);
      });
  }, [urlToScan, scanTriggered]);

  const getPredictionBadge = (prediction: string | undefined) => {
  if (!prediction || prediction.toLowerCase() === 'n/a') return 'bg-gray-300 text-gray-800';
  if (prediction.toLowerCase() === 'scam') return 'bg-red-600 text-white';
  if (prediction.toLowerCase() === 'legit') return 'bg-green-600 text-white';
  return 'bg-gray-300 text-gray-800';
};


  const handleRescan = () => {
    setLoading(true);
    setScanTriggered(false);
  };

  const handleDownload = () => {
    if (!result) return;

    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(16);
    doc.text(sanitizeText('Scam Detection Report'), 15, y);
    y += 10;

    doc.setFontSize(12);
    doc.text(sanitizeText(`URL: ${result.url}`), 15, y); y += 8;
    doc.text(sanitizeText(`Scam Score: ${(result.scam_score * 100).toFixed(1)}%`), 15, y); y += 8;
    doc.text(sanitizeText(`Risk Level: ${result.risk_level}`), 15, y); y += 8;
    doc.text(sanitizeText(`Scanner Engine: ${result.proceeded_with}`), 15, y); y += 12;

    doc.setFont('helvetica', 'bold');
    doc.text(sanitizeText('Reasons:'), 15, y); y += 8;
    doc.setFont('helvetica', 'normal');

    result.reasons.forEach((r, i) => {
      const lines = doc.splitTextToSize(`${i + 1}. ${sanitizeText(r)}`, 180);
      doc.text(lines, 15, y);
      y += lines.length * 7;
    });

    y += 5;
    doc.setFont('helvetica', 'bold');
    doc.text(sanitizeText('Safety Tip:'), 15, y); y += 8;
    doc.setFont('helvetica', 'normal');

    const fallbackTip = "⚠️ This tool is intended only for online shopping sites. No scam evaluation applied.";
    const tipLines = doc.splitTextToSize(
      sanitizeText(result.proceeded_with?.includes("Scraping skipped") ? fallbackTip : result.tips || ''),
      180
    );
    doc.text(tipLines, 15, y);

    doc.save('scam_scan_report.pdf');
  };

  return (
    <div className="min-h-screen bg-[#0B0E1C] p-6 text-gray-900">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl p-10">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#111827]">Website Scan Result</h1>

        {loading ? (
          <p className="text-gray-600 text-center">Scanning in progress...</p>
        ) : result ? (
          <>
            <div className="flex flex-col items-center justify-center mb-10">
              <span className={`inline-block px-8 py-3 rounded-full font-bold text-xl ${
                result.proceeded_with?.includes('Scraping skipped') ? 'bg-gray-400 text-white' : getPredictionBadge(result.tfidf_prediction)
              }`}>
                {result.proceeded_with?.includes('Scraping skipped') ? 'Scan Skipped' :
                  result.tfidf_prediction === 'legit' ? 'LEGIT SITE' : 'SCAM DETECTED!'}
              </span>
              <p className="text-xl font-semibold mt-5 break-all text-center text-[#1F2937]">{result.url}</p>
              <p className="text-sm text-gray-500 mt-2">Scan completed using: {result.proceeded_with}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              <div className="bg-gray-100 border border-gray-300 rounded-xl p-6 shadow">
                <p className="text-[16px] text-gray-500 font-medium mb-1">Scam Score</p>
                <p className="text-[22px] font-extrabold">{(result.scam_score * 100).toFixed(1)}%</p>
              </div>
              <div className="bg-gray-100 border border-gray-300 rounded-xl p-6 shadow">
                <p className="text-[16px] text-gray-500 font-medium mb-1">Risk Level</p>
                <p className="text-[18px] font-semibold text-red-600">
                  {result.risk_level
  ? result.risk_level.replace(/🔴|🟡|🟢|✅|🚫|⚠️|\(.*?\)/g, '').trim()
  : 'Not Applicable'}

                </p>
              </div>
              <div className="bg-gray-100 border border-gray-300 rounded-xl p-6 shadow">
                <p className="text-[16px] text-gray-500 font-medium mb-1">Scanner Engine</p>
                <p className="text-[18px] font-semibold">
  {result.proceeded_with?.includes("Scraping skipped")
    ? "Scraping Skipped"
    : result.proceeded_with?.toLowerCase().includes("blocked")
    ? "Blacklisted"
    : "Scraping + NLP + Flags"}
</p>

              </div>
            </div>

            <div className="mb-8">
              <p className="text-[16px] text-gray-600 font-semibold mb-2">Why this result?</p>
              {Array.isArray(result.reasons) && result.reasons.map((reason, idx) => (
  <div
    key={idx}
    className="bg-gray-100 border-l-4 border-purple-500 text-gray-900 px-4 py-3 mb-2 rounded-md text-[16px] font-medium"
  >
    {reason}
  </div>
))}

            </div>

            <div className="mb-10">
              <p className="text-[16px] text-gray-600 font-semibold mb-2">Safety Tip:</p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 px-5 py-3 rounded-md font-medium text-[16px]">
                {result.proceeded_with?.includes("Scraping skipped")
                  ? "⚠️ This tool is designed to evaluate online shopping websites only, based on extracted information."
                  : result.tips}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={handleRescan}
                className="bg-[#6D28D9] text-white px-6 py-3 rounded-lg hover:bg-purple-800 text-lg font-semibold transition"
              >
                RESCAN
              </button>
              <button
                onClick={handleDownload}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:opacity-90 text-lg font-semibold transition"
              >
                DOWNLOAD REPORT
              </button>
            </div>
          </>
        ) : (
          <p className="text-red-600 font-semibold text-center">No result found or scan failed.</p>
        )}
      </div>
    </div>
  );
}
