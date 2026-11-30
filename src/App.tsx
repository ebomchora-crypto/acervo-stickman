import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import FormatPotential from "./components/FormatPotential";
import HowItWorks from "./components/HowItWorks";
import Catalog from "./components/Catalog";
import VideoGallery from "./components/VideoGallery";
import Bonus from "./components/Bonus";
import SocialProof from "./components/SocialProof";
import AudienceFit from "./components/AudienceFit";
import Pricing from "./components/Pricing";
import Guarantee from "./components/Guarantee";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import StickyMobileCta from "./components/StickyMobileCta";
import { initTracking } from "./lib/tracking";

export default function App() {
  useEffect(() => {
    initTracking();
  }, []);

  return (
    <div className="min-h-screen bg-ink-950 text-bone-100">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <FormatPotential />
        <HowItWorks />
        <Catalog />
        <VideoGallery />
        <Bonus />
        <SocialProof />
        <AudienceFit />
        <Pricing />
        <Guarantee />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  );
}
