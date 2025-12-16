"use client";

import Link from "next/link";

type Post = {
  id: number;
  tag: string;
  title: string;
  excerpt: string;
  time: string;
  featured?: boolean;
  brand?: string;
};

const posts: Post[] = [
  {
    id: 1,
    tag: "Customer Story",
    title: "How artisans scaled flavor with ZipZip",
    excerpt: "Inside the process that helped creators reach more pickle lovers.",
    time: "4 min read",
    featured: true,
    brand: "ZipZip"
  },
  {
    id: 2,
    tag: "Customer Story",
    title: "Becoming a flavor-first platform",
    excerpt: "What it takes to craft and distribute authentic Nepali taste.",
    time: "3 min read",
    brand: "Intercom"
  },
  {
    id: 3,
    tag: "Customer Story",
    title: "Reaching 2M+ impressions with creators",
    excerpt: "Partnering with local chefs to grow community and demand.",
    time: "5 min read",
    brand: "FreshBooks"
  }
];

export default function BlogSection() {
  const featured = posts.find((p) => p.featured);
  const others = posts.filter((p) => !p.featured);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">From the Blog</h2>
          <p className="text-gray-600">Stories and guides from the ZipZip community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured && (
            <article className="md:col-span-2 lg:col-span-3 bg-white shadow-2xl overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 p-6">
                  <div className="w-full h-44 lg:h-full rounded-xl bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-300 flex items-center justify-center">
                    <span className="text-white text-3xl font-bold lowercase">{featured.brand}</span>
                  </div>
                </div>
                <div className="lg:w-3/5 p-6 relative">
                  <div className="text-xs uppercase tracking-wide text-orange-600 font-semibold mb-2">{featured.tag}</div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{featured.title}</h3>
                  <p className="text-gray-600 mb-8">{featured.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">{featured.time}</span>
                    <Link href="#" className="px-4 py-2 rounded-full bg-orange-600 text-white font-semibold">Read more</Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {others.map((p) => (
            <article key={p.id} className="bg-white  shadow-2xl overflow-hidden">
              <div className="flex">
                <div className="w-1/3 p-4">
                  <div className="w-full h-28 rounded-xl bg-gradient-to-br from-orange-200 to-amber-200 flex items-center justify-center">
                    <span className="text-orange-700 font-semibold text-sm">{p.brand}</span>
                  </div>
                </div>
                <div className="w-2/3 p-4">
                  <div className="text-[11px] uppercase tracking-wide text-orange-600 font-semibold mb-1">{p.tag}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">{p.title}</h4>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{p.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs">{p.time}</span>
                    <Link href="#" className="text-orange-600 font-semibold text-sm">Read more →</Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
