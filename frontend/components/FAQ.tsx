"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What makes ZipZip pickles unique?",
    a: "We handcraft small batches using traditional Nepali techniques, natural ingredients, and carefully controlled aging for deep, balanced flavors."
  },
  {
    q: "Are your products spicy?",
    a: "We offer a range from mild to hot. Sukuti variants are typically medium-spicy with smoky notes, while Achar can range from tangy-mild to bold-hot."
  },
  {
    q: "How should I store the pickles?",
    a: "Keep sealed jars in a cool, dry place. Once opened, refrigerate and use clean utensils to preserve freshness."
  },
  {
    q: "Do you use artificial preservatives?",
    a: "No. We rely on traditional preservation methods, natural oils, spices, and proper fermentation or curing."
  },
  {
    q: "What is the shelf life?",
    a: "Unopened jars last 6–12 months depending on the variant. After opening, consume within 4–6 weeks for best taste and texture."
  }
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
          <p className="text-gray-600">Answers to common questions about our pickles and sukuti.</p>
        </div>
        <div className="divide-y divide-gray-200">
          {faqs.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div key={idx}>
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between py-6"
                >
                  <span className="text-left text-gray-900 text-2xl md:text-3xl font-light">{item.q}</span>
                  <span className="text-gray-500">→</span>
                </button>
                {isOpen && (
                  <div className="pb-6 text-gray-700">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
