import { useState, useEffect } from "react";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsBar from "./components/StatsBar";
import MarqueeBanner from "./components/MarqueeBanner";
import MenuSection from "./components/MenuSection";
import AmbienceSection from "./components/AmbienceSection";
import TestimonialsSection from "./components/TestimonialsSection";
import GalleryMarquee from "./components/GalleryMarquee";
import LocationSection from "./components/LocationSection";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useSmoothScroll();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="grain relative min-h-screen w-full overflow-x-hidden flex flex-col" style={{ background: "var(--color-bg)" }}>
      {/* Cursor */}
      <CustomCursor />

      {/* Loading */}
      <LoadingScreen isLoading={isLoading} />

      {/* Main content */}
      <div
        className="w-full flex-grow flex flex-col"
        style={{
          opacity: isLoading ? 0 : 1,
          transition: "opacity 0.5s ease 0.3s",
        }}
      >
        {/* Navigation */}
        <Navbar />

        {/* Hero */}
        <HeroSection />

        {/* Stats bar */}
        <StatsBar />

        {/* Marquee */}
        <MarqueeBanner />

        {/* Menu section */}
        <MenuSection />

        {/* Second marquee (reversed) */}
        <MarqueeBanner reverse />

        {/* Ambience / Courtyard */}
        <AmbienceSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Gallery marquee */}
        <GalleryMarquee />

        {/* Location */}
        <LocationSection />

        {/* Footer */}
        <Footer />

        {/* Floating CTA */}
        <FloatingCTA />
      </div>
    </div>
  );
}
