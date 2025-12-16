import PageLoader from "@/components/PageLoader";
import Navbar from "@/components/Navbar";
import DiscountModal from "@/components/DiscountModal";
import NewHero from "@/components/NewHero";
import Features from "@/components/Features";
import ProductShowcaseNew from "@/components/ProductShowcaseNew";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import About from "@/components/About";
import CategoryBento from "@/components/CategoryBento";
import Process from "@/components/Process";
import PicklingProcess from "@/components/PicklingProcess";
import NearbyStores from "@/components/NearbyStores";
import Distributor from "@/components/Distributor";
import BestSellers from "@/components/BestSellers";
import WhyZipZip from "@/components/WhyZipZip";
import FAQ from "@/components/FAQ";
import VideoSection from "@/components/VideoSection";
import BlogSection from "@/components/BlogSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <PageLoader />
      <DiscountModal />
      <Navbar />
      <HeroSection />
      <ProductShowcaseNew />
      <BestSellers/>
      <About/>
      <CategoryBento/>
      <WhyZipZip />
      <Process/>
      <NearbyStores />
      <Distributor />
      <VideoSection />
      <Testimonials />
      <FAQ />
      <BlogSection />
      <CTA />
      <Footer />

      {/* <Navbar />
      <HeroSection/>
      <ProductShowcaseNew />
      <BestSellers />
      <About/>
      <CategoryBento/>
      <WhyZipZip />
     
      <Process/>
      <NearbyStores />
      <Distributor />
      <Testimonials />
      <CTA /> */}
      {/* <Footer /> */}
    </main>
  );
}
