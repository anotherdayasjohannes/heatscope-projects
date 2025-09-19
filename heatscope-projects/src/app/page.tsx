// src/app/page.tsx

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TeaserSection from "@/components/TeaserSection";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TeaserSection />
      <Footer />
    </main>
  );
}