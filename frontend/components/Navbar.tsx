"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, memo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { MdLanguage } from "react-icons/md";

const Navbar = memo(() => {
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const { count } = useCart();
  const [expandedSection, setExpandedSection] = useState<number | null>(null);
  const [expandedMobileSections, setExpandedMobileSections] = useState<Record<number, boolean>>({});

  // Navigation items
  const navigationItems = {
    products: {
      id: 'products',
      name: 'Products',
      path: '/products',
      type: 'dropdown',
      sections: [
        {
          title: 'Achar',
          subsections: [
            {
              title: 'Veg',
              items: [
                { name: 'Tomato Achar', description: 'Tangy Nepali tomato pickle' },
                { name: 'Mixed Veg Achar', description: 'Assorted vegetables with traditional spices' },
                { name: 'Radish Achar', description: 'Mula achar with aromatic spices' },
              ],
            },
            {
              title: 'Non-Veg',
              items: [
                { name: 'Chicken Achar', description: 'Traditional Nepali spiced chicken pickle' },
                { name: 'Buff Achar', description: 'Spicy buffalo meat pickle with authentic flavors' },
                { name: 'Pork Achar', description: 'Tender pork infused with aromatic spices' },
              ],
            },
          ],
        },
        {
          title: 'Dry Meat',
          items: [
            { name: 'Buff Dry Meat', description: 'Dried buffalo meat with rich seasonings' },
            { name: 'Pork Dry Meat', description: 'Dehydrated pork with traditional spices' },
          ],
        },
        {
          title: 'Masala',
          items: [
            { name: 'Masala', description: 'Assorted spice blends and seasonings' },
          ],
        },
      ],
    },
    company: {
      id: 'company',
      name: 'Company',
      path: '/company',
      type: 'dropdown',
      items: [
        { name: 'About Us', description: 'Our story and mission' },
        { name: 'Our Team', description: 'Meet the makers' },
        { name: 'Sustainability', description: 'Our environmental commitment' },
      ],
    },
    contact: {
      id: 'contact',
      name: 'Contact',
      path: '/contact',
      type: 'link',
    },
  };


  return (
    <>
      <nav 
        ref={navbarRef}
        className="fixed top-0 left-0 right-0 z-50 w-full mt-5"
      >
      <motion.div
        className="bg-gray-50 w-[85vw] md:w-11/12 lg:w-4/5 mx-auto rounded-lg shadow-xl border border-orange-100"
        onMouseLeave={() => setHoveredDropdown(null)}
      >
        {/* Main Navigation */}
        <div className="flex items-center px-4 md:px-8 py-4 border-b-4 border-orange-500">
          <div className="lg:hidden flex-1 flex items-center justify-start gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-black text-2xl"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
          {/* Logo */}
          <div className="flex-1 flex items-center justify-center lg:justify-start gap-2 cursor-pointer">
            <Image 
              src="/zipzip-logo.png"
              alt="ZipZip Logo" 
              width={60} 
              height={60} 
            />
           
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
            {['products', 'company', 'contact'].map((item) => (
              <div
                key={item}
                className="relative"
                onMouseEnter={() => setHoveredDropdown(item)}
              >
                <Link href={navigationItems[item as keyof typeof navigationItems].path} className="flex items-center gap-1 text-black hover:text-orange-500 transition-colors capitalize text-xl">
                  {navigationItems[item as keyof typeof navigationItems].name}
                  {navigationItems[item as keyof typeof navigationItems].type === 'dropdown' && (
                    <svg
                      className={`w-4 h-4 transition-transform text-orange-400 ${
                        hoveredDropdown === item ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </Link>
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4 flex-1 justify-end">
            <Link href="/distributor" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-bold transition-colors">
              Be a distributor
            </Link>
            <button
              onClick={() => {
                try {
                  document.cookie = 'googtrans=/en/zh-CN; path=/';
                  const host = window.location.hostname;
                  document.cookie = `googtrans=/en/zh-CN; domain=${host}; path=/`;
                  const select = document.querySelector<HTMLSelectElement>('.goog-te-combo');
                  if (select) {
                    select.value = 'zh-CN';
                    select.dispatchEvent(new Event('change'));
                    return;
                  }
                  window.location.reload();
                } catch {
                  window.location.reload();
                }
              }}
              type="button"
              className="text-orange-500 hover:text-orange-600 text-2xl"
              aria-label="Switch to Chinese"
              title="中文"
            >
              <MdLanguage />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex-1 flex items-center justify-end gap-3">
            <button
              onClick={() => {
                try {
                  document.cookie = 'googtrans=/en/zh-CN; path=/';
                  const host = window.location.hostname;
                  document.cookie = `googtrans=/en/zh-CN; domain=${host}; path=/`;
                  const select = document.querySelector<HTMLSelectElement>('.goog-te-combo');
                  if (select) {
                    select.value = 'zh-CN';
                    select.dispatchEvent(new Event('change'));
                  } else {
                    window.location.reload();
                  }
                } catch {
                  window.location.reload();
                }
              }}
              type="button"
              className="text-orange-500 hover:text-orange-600 text-xl"
              aria-label="Switch to Chinese"
              title="中文"
            >
              <MdLanguage />
            </button>
          </div>
        </div>

        {/* Dropdown Menus */}
        {hoveredDropdown && navigationItems[hoveredDropdown as keyof typeof navigationItems]?.type === 'dropdown' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-8 py-6 flex gap-4">
              {/* Context Path */}
              <div className="text-sm text-black">
                {navigationItems[hoveredDropdown as keyof typeof navigationItems].path}
              </div>

              {/* Dropdown Items */}
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-0">
                {hoveredDropdown === "products"
                    ? (<>
                      {(navigationItems.products as any).sections.map((section: any, sectionIndex: number) => (
                      <div key={sectionIndex} className="flex-1">
                        <button
                          className="font-bold text-orange-500 mb-4 text-2xl flex items-center gap-2"
                          onClick={() => setExpandedSection(expandedSection === sectionIndex ? null : sectionIndex)}
                        >
                          {section.title}
                          <span className={`transition-transform ${expandedSection === sectionIndex ? "rotate-180" : "rotate-0"}`}>▾</span>
                        </button>
                        {expandedSection === sectionIndex && (
                          <div className="space-y-3">
                            {section.subsections
                              ? section.subsections.map((sub: any, subIndex: number) => (
                                  <div key={subIndex} className="mb-2">
                                    <div className="font-semibold text-black text-xl mb-2">{sub.title}</div>
                                    <div className="space-y-3">
                                      {sub.items.map((product: any, index: number) => (
                                        <a
                                          key={index}
                                          href={`#${product.name.toLowerCase().replace(/\s+/g, "-")}`}
                                          className="flex items-start gap-3 group cursor-pointer"
                                        >
                                          <span className="text-orange-500 mt-1">•</span>
                                          <div>
                          <div className="font-semibold text-black text-lg group-hover:text-orange-400 transition-colors">
                            {product.name}
                          </div>
                          <div className="text-base text-black">{product.description}</div>
                                          </div>
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                ))
                              : section.items.map((product: any, index: number) => (
                                  <a
                                    key={index}
                                    href={`#${product.name.toLowerCase().replace(/\s+/g, "-")}`}
                                    className="flex items-start gap-3 group cursor-pointer"
                                  >
                                    <span className="text-orange-500 mt-1">•</span>
                                    <div>
                                      <div className="font-semibold text-black text-lg group-hover:text-orange-400 transition-colors">
                                        {product.name}
                                      </div>
                                      <div className="text-base text-black">{product.description}</div>
                                    </div>
                                  </a>
                                ))}
                          </div>
                        )}
                      </div>
                    ))}
                      <div className="hidden lg:block">
                        <Image src="/images/chicken-achar.jpg" alt="Achar" width={320} height={200} className="w-full h-40 object-cover rounded-lg" />
                      </div>
                      <div className="hidden lg:block">
                        <Image src="/images/buff-dry-meat.jpg" alt="Dry Meat" width={320} height={200} className="w-full h-40 object-cover rounded-lg" />
                      </div>
                    </>)
                    : (navigationItems.company as any).items.map((product: any, index: number) => (
                      <a
                        key={index}
                        href={`/company#${(
                          ({
                            'about us': 'about',
                            'our team': 'team',
                            'sustainability': 'sustainability'
                          } as Record<string, string>)[product.name.toLowerCase()] || ''
                        )}`}
                        className="flex items-start gap-3 group cursor-pointer"
                      >
                        <span className="text-orange-500 mt-1">•</span>
                        <div>
                          <div className="font-semibold text-black text-lg group-hover:text-orange-400 transition-colors">
                            {product.name}
                          </div>
                          <div className="text-base text-black">{product.description}</div>
                        </div>
                      </a>
                    ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-700"
          >
            <div className="px-6 py-4 space-y-3">
              {/* Navigation Items */}
              {['products', 'company', 'contact'].map((itemId) => {
                const item = navigationItems[itemId as keyof typeof navigationItems];
                return (
                  <div key={itemId}>
                    {item.type === 'dropdown' ? (
                      <>
                        <button className="text-black font-semibold text-xl w-full text-left flex items-center justify-between">
                          {item.name}
                          <span className="text-orange-500">↓</span>
                        </button>
                        <div className="pl-4 mt-2 space-y-2">
                          {itemId === 'products'
                            ? (item as any).sections.map((section: any, idx: number) => (
                                <div key={idx} className="mb-3">
                                  <button
                                    className="font-semibold text-orange-500 text-xl mb-2 flex items-center gap-2"
                                    onClick={() => setExpandedMobileSections((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                                  >
                                    {section.title}
                                    <span className={`transition-transform ${expandedMobileSections[idx] ? "rotate-180" : "rotate-0"}`}>▾</span>
                                  </button>
                                  {expandedMobileSections[idx] && (
                                    <div>
                                      {section.subsections
                                        ? section.subsections.map((sub: any, j: number) => (
                                            <div key={j} className="mb-2">
                                              <div className="text-black font-semibold text-xl">{sub.title}</div>
                                              {sub.items.map((subItem: any, i: number) => (
                                                <a
                                                  key={i}
                                                  href={`#${subItem.name.toLowerCase().replace(/\s+/g, "-")}`}
                                                  className="block text-black text-lg py-1 hover:text-orange-400"
                                                  onClick={() => setMobileMenuOpen(false)}
                                                >
                                                  • {subItem.name}
                                                </a>
                                              ))}
                                            </div>
                                          ))
                                        : section.items.map((subItem: any, i: number) => (
                                            <a
                                              key={i}
                                              href={`#${subItem.name.toLowerCase().replace(/\s+/g, "-")}`}
                                              className="block text-black text-lg py-1 hover:text-orange-400"
                                              onClick={() => setMobileMenuOpen(false)}
                                            >
                                              • {subItem.name}
                                            </a>
                                          ))}
                                    </div>
                                  )}
                                </div>
                              ))
                            : (item as any).items.map((subItem: any, idx: number) => (
                                <a
                                  key={idx}
                                  href={`/company#${(
                                    ({
                                      'about us': 'about',
                                      'our team': 'team',
                                      'sustainability': 'sustainability'
                                    } as Record<string, string>)[subItem.name.toLowerCase()] || ''
                                  )}`}
                                  className="block text-black text-sm py-1 hover:text-orange-400"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  • {subItem.name}
                                </a>
                              ))}
                        </div>
                      </>
                    ) : (
                      <a
                        href={item.path}
                        className="block text-black hover:text-orange-500 font-semibold text-lg py-2"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    )}
                  </div>
                );
              })}

              {/* Mobile CTA */}
              <div className="flex items-center justify-center pt-4">
                <Link
                  href="/distributor"
                  className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold text-lg hover:bg-orange-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Be a distributor
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </nav>
    </>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;
