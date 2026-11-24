"use client";

import { useEffect, useState } from "react";
import AeroLoader from "@/components/AeroLoader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import HomeCatalogPreview from "@/components/HomeCatalogPreview";
import ForgingFeatures from "@/components/ForgingFeatures";
// import GlobalBespoke from "@/components/GlobalBespoke";
// Scroll-baked image sequence; the real WebGL configurator is only loaded after "Enter Configurator".
import ConfiguratorScrollSequence from "@/components/ConfiguratorScrollSequence";
import ParallaxDivider from "@/components/ParallaxDivider";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  // Lock body scroll during loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [loading]);

  return (
    <main className="min-h-screen bg-aero-dark text-aero-light overflow-x-clip">
      {loading && <AeroLoader onComplete={() => setLoading(false)} />}

      <Navbar />

      <div>
        <Hero />
        <Gallery />
        <ConfiguratorScrollSequence />
        {/* <WheelShowcase /> */}
        <ParallaxDivider src="/media/background_2.webp" compact>
          <ForgingFeatures />
        </ParallaxDivider>
        <Roadmap />
        <HomeCatalogPreview />
        {/* <ParallaxDivider reduced>
          <GlobalBespoke />
        </ParallaxDivider> */}
        {/* <SocialGrid /> */}
        {/* <FlashlightReveal /> */}
        <Footer />
      </div>
    </main>
  );
}
