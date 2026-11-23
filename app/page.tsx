import Hero from "@/components/sections/Hero";
// import DevToolsSection from "@/components/sections/DevToolsSection";
import TopMarquee from "@/components/sections/TopMarquee";
import SuccessStories from "@/components/sections/SuccessStories";
import ModelSection from "@/components/sections/ModelSection";
import LogosSection from "@/components/sections/LogosSection";
import StatsSection from "@/components/sections/StatsSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import MosaicSection from "@/components/sections/MosaicSection";
// import ShowcaseSection from "@/components/sections/ShowcaseSection";
import ReasonsSection from "@/components/sections/ReasonsSection";
import FounderStorySection from "@/components/sections/FounderStorySection";
import ServicesSection from "@/components/sections/ServicesSection";
import DreamCtaSection from "@/components/sections/DreamCtaSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";

import Footer from "@/components/sections/Footer";
import "./business.css";

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden">
      <a href="#examples" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 focus:z-50 focus:bg-white focus:p-3">דילוג לדוגמאות</a>
      <Hero />
      {/* White page region begins right after the hero. The marquee straddles
          the hero's dark bottom edge, then DevTools and the rest sit on white. */}
      <div className="relative bg-white">
        <TopMarquee />
        {/* <DevToolsSection /> */}
        <LogosSection />
        <ModelSection />
        <SuccessStories />
        <StatsSection />
        <ComparisonSection />
        <MosaicSection />
        {/* <ShowcaseSection /> */}
        <ReasonsSection />
        <FounderStorySection />
        <ServicesSection />
        <DreamCtaSection />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
