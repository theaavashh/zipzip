import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Script from "next/script";

export const metadata: Metadata = {
  title: "ZipZip Pickles - Premium Artisan Pickles",
  description: "Handcrafted premium pickles with natural ingredients and traditional recipes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <CartProvider>
          <LanguageProvider>
          <div id="google_translate_element" style={{ display: 'none' }} />
          <Script id="google-translate-init" strategy="beforeInteractive">
            {`
              function googleTranslateElementInit(){
                new google.translate.TranslateElement({
                  pageLanguage: 'en',
                  includedLanguages: 'zh-CN',
                  autoDisplay: false
                }, 'google_translate_element');
              }
            `}
          </Script>
          <Script id="google-translate" src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="lazyOnload" />
          {children}
          </LanguageProvider>
        </CartProvider>
      </body>
    </html>
  );
}
