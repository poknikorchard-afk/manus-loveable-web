import SeasonalBanner from "@/components/SeasonalBanner";
import GlassNav from "@/components/GlassNav";
import HeroSection from "@/components/HeroSection";
import CultivarSection from "@/components/CultivarSection";
import TraceabilityTimeline from "@/components/TraceabilityTimeline";
import WholesaleDashboard from "@/components/WholesaleDashboard";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SeasonalBanner />
      <GlassNav />
      <HeroSection />
      <CultivarSection />
      <TraceabilityTimeline />
      <WholesaleDashboard />
      <Footer />
    </div>
  );
};

export default Index;
