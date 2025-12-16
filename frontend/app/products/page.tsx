"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";
import { MdSearch } from "react-icons/md";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function ProductsPage() {
  const { addItem } = useCart();
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".auto-scroll-x"));
    const intervals: number[] = [];
    nodes.forEach((el) => {
      el.dataset.paused = "false";
      const onEnter = () => { el.dataset.paused = "true"; };
      const onLeave = () => { el.dataset.paused = "false"; };
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
      (el as any)._onEnter = onEnter;
      (el as any)._onLeave = onLeave;

      const items = Array.from(el.querySelectorAll<HTMLElement>(".auto-scroll-item"));
      if (items.length === 0) return;
      let index = 0;
      const positions = () => items.map(i => i.offsetLeft);
      const step = () => {
        if (el.dataset.paused === "true") return;
        const pos = positions();
        index = (index + 1) % pos.length;
        const target = pos[index];
        el.scrollTo({ left: target, behavior: "smooth" });
      };
      const timer = window.setInterval(step, 1000);
      intervals.push(timer);
    });
    return () => {
      nodes.forEach((el) => {
        el.removeEventListener("mouseenter", (el as any)._onEnter);
        el.removeEventListener("mouseleave", (el as any)._onLeave);
      });
      intervals.forEach(clearInterval);
    };
  }, []);
  const productCategories = [
    {
      id: 'achar',
      title: 'Achar',
      description: 'Traditional Nepali spiced pickles with authentic flavors',
      products: [
        {
          id: 1,
          name: 'Chicken Achar',
          description: 'Traditional Nepali spiced chicken pickle',
          price: 'Rs. 599',
          image: '/chicken-achar.webp',
          ingredients: ['Chicken', 'Mustard Oil', 'Chili', 'Turmeric', 'Garlic', 'Ginger', 'Salt'],
          howToEat: 'Serve with rice, roti, or as a side dish. Can be eaten directly or mixed with vegetables.'
        },
        {
          id: 2,
          name: 'Buff Achar',
          description: 'Spicy buffalo meat pickle with authentic flavors',
          price: 'Rs. 649',
          image: '/buff_achar.webp',
          ingredients: ['Buffalo Meat', 'Mustard Oil', 'Chili', 'Cumin', 'Coriander', 'Garlic', 'Salt'],
          howToEat: 'Enjoy with steamed rice or flatbreads. Perfect as a starter or accompaniment to main dishes.'
        },
       
      ]
    },
    {
      id: 'dry-meat',
      title: 'Dry Meat',
      description: 'Dehydrated meats with traditional seasonings',
      products: [
        {
          id: 4,
          name: 'Buff Dry Meat',
          description: 'Dried buffalo meat with rich seasonings',
          price: 'Rs. 799',
          image: '/sukuti.png',
          ingredients: ['Buffalo Meat', 'Salt', 'Turmeric', 'Chili Powder', 'Cumin', 'Garlic'],
          howToEat: 'Consume as a snack or add to soups and stews for extra flavor. Can be fried for a crispy texture.'
        },
        
      ]
    },
    {
      id: 'Tea',
      title: 'Tea',
      description: 'Assorted spice blends and seasonings',
      products: [
        {
          id: 6,
          name: 'Masala Tea',
          description: 'Assorted spice blends',
          price: 'Rs. 399',
          image: '/tea.webp',
          ingredients: ['Cumin', 'Coriander', 'Turmeric', 'Red Chili', 'Black Salt', 'Amchoor', 'Garam Masala'],
          howToEat: 'Use 1-2 teaspoons per dish. Add to curries, vegetables, or meat preparations for authentic flavor.'
        },
      ]
    }
  ];

  const [query, setQuery] = useState("");
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, "-");
  const allProducts = productCategories.flatMap((cat) =>
    cat.products.map((p) => ({ ...p, category: cat.title, categoryId: cat.id }))
  );
  const filtered = query.trim()
    ? allProducts.filter((p) =>
        (p.name + " " + p.description).toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow w-full mt-28">
        <div className="bg-gradient-to-r from-primary to-orange-600 py-20">
          <div className="container mx-auto px-0 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Products</h1>
            <p className="text-xl text-white max-w-2xl mx-0 sm:mx-auto">
              Discover our range of artisan pickles, crafted with traditional methods and natural ingredients.
            </p>
          </div>
        </div>

        <div className="bg-white border-b">
          <div className="container mx-auto px-6 md:px-16 py-8">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <MdSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 text-2xl" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-14 pr-6 py-4 rounded-full text-black bg-white border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-lg shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {query.trim() ? (
          <div className="bg-gray-50 pt-12">
            <div className="w-5xl px-8 md:px-16 max-w-9xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Search Results</h2>
                <p className="text-gray-600">{filtered.length} items found</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((product) => (
                  <div key={`search-${product.id}-${product.categoryId}`} className="bg-white rounded-md shadow-md overflow-hidden">
                    <Link href={`/products/${product.id}`} className="bg-gray-200 w-full h-64 flex items-center justify-center block">
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                    </Link>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-semibold text-gray-900">
                          <Link href={`/products/${product.id}`}>{product.name}</Link>
                        </h4>
                        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-700">{product.category}</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                     
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 pt-12 ">
            <div className="w-5xl px-8 md:px-16 max-w-9xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Our Range</h2>
                <p className="text-gray-600 max-w-2xl mx-0 sm:mx-auto">
                  Each product is carefully crafted using time-honored recipes and the finest ingredients.
                </p>
              </div>
              {(categoryParam ? productCategories.filter((c) => c.id === categoryParam || normalize(c.title) === categoryParam) : productCategories).map((category) => (
                <div key={category.id} className="mb-24">
                  <div className="flex flex-col md:flex-row md:items-start md:gap-8">
                    <div className="md:w-[30vw] w-full md:sticky md:top-32">
                      <h3 className="text-3xl font-bold text-gray-900 mb-3">{category.title}</h3>
                      <p className="text-gray-700 mb-4">{category.description}</p>
                     
                    </div>
                    <div className="md:w-[70vw] w-full overflow-hidden">
                      <div className="auto-scroll-x flex gap-6 overflow-x-auto py-2 snap-x snap-mandatory">
                        {category.products.map((product) => (
                          <div key={product.id} className="auto-scroll-item snap-start min-w-[280px] bg-white rounded-md shadow-md overflow-hidden">
                            <Link href={`/products/${product.id}`} className="bg-gray-200 w-full h-64 flex items-center justify-center block">
                              <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                            </Link>
                            <div className="p-4">
                              <h4 className="text-lg font-semibold text-gray-900 mb-1">
                                <Link href={`/products/${product.id}`}>{product.name}</Link>
                              </h4>
                              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                             
                            </div>
                          </div>
                        ))}
                        
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Special Offers Section */}
        <div className="py-16 bg-white">
          <div className="container mx-auto px-0 max-w-full">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Special Offers</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Take advantage of our seasonal deals and bundle offers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-r from-primary to-orange-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Family Pack</h3>
                <p className="mb-4">Get 3 jars of your choice for the price of 2!</p>
                <button className="bg-white text-primary px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition duration-300">
                  Shop Family Pack
                </button>
              </div>

              <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Seasonal Special</h3>
                <p className="mb-4">Limited time offer on our new seasonal flavors.</p>
                <button className="bg-white text-orange-600 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition duration-300">
                  Explore Flavors
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
