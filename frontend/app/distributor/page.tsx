import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function DistributorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow mt-32">
        <section className="container mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900">Become a Global Distributor</h1>
                <p className="mt-4 text-lg text-gray-700 max-w-xl">Join ZipZip’s international network to bring our artisan products to new markets. We offer reliable supply, competitive margins, and marketing support tailored to your region.</p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="rounded-xl border border-gray-200 p-5 bg-gray-50">
                    <div className="text-gray-900 font-semibold">Exclusive Territories</div>
                    <p className="text-gray-600 mt-2">Work with defined territories to grow sustainably and avoid channel conflict.</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 p-5 bg-gray-50">
                    <div className="text-gray-900 font-semibold">Marketing Support</div>
                    <p className="text-gray-600 mt-2">Access assets, launch kits, and co-marketing programs for local activation.</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 p-5 bg-gray-50">
                    <div className="text-gray-900 font-semibold">Stable Supply</div>
                    <p className="text-gray-600 mt-2">Forecast-driven production and export-ready packaging for global logistics.</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 p-5 bg-gray-50">
                    <div className="text-gray-900 font-semibold">Healthy Margins</div>
                    <p className="text-gray-600 mt-2">Tiered pricing with volume incentives and long-term partnership terms.</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#fbf9f4] rounded-2xl border border-gray-200 p-6">
                <div className="space-y-6">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Eligibility</div>
                    <ul className="mt-3 space-y-2 text-gray-700">
                      <li>Registered business with import capability</li>
                      <li>Distribution network in target market</li>
                      <li>Minimum quarterly volume commitments</li>
                      <li>Ability to support local marketing</li>
                    </ul>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Regions Served</div>
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3 text-gray-700">
                      <span>Asia</span>
                      <span>Europe</span>
                      <span>North America</span>
                      <span>Middle East</span>
                      <span>Africa</span>
                      <span>Oceania</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">How It Works</div>
                    <ol className="mt-3 space-y-2 text-gray-700 list-decimal list-inside">
                      <li>Submit distributor request</li>
                      <li>Review and qualification call</li>
                      <li>Contract and onboarding</li>
                      <li>Place first order and launch</li>
                    </ol>
                  </div>
                </div>
                <div className="mt-8">
                  <Link href="/contact#message" className="inline-block bg-gray-900 text-white rounded-md px-6 py-3">Apply to be a distributor</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="container mx-auto px-6 mt-10">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-gray-900">Distributor Inquiry</h2>
            <p className="text-gray-700 mt-2">Share a few details and our partnerships team will reach out.</p>
            <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <input className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-900 focus:outline-none" placeholder="Company name" />
              <input className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-900 focus:outline-none" placeholder="Business email" type="email" />
              <input className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-900 focus:outline-none" placeholder="Country" />
              <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-900 focus:outline-none">
                <option value="">Estimated quarterly volume</option>
                <option>1–500 units</option>
                <option>501–2,000 units</option>
                <option>2,001–10,000 units</option>
                <option>10,000+ units</option>
              </select>
              <textarea className="md:col-span-2 w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-gray-900 focus:outline-none" rows={5} placeholder="Tell us about your market and channel" />
              <div className="md:col-span-2">
                <button className="px-6 py-3 rounded-full bg-gray-900 hover:bg-black text-white font-semibold">Submit inquiry</button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
