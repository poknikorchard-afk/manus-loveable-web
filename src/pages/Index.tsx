import GlassNav from "@/components/GlassNav";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import CultivarSection from "@/components/CultivarSection";
import TrustSection from "@/components/TrustSection";
import TraceabilityTimeline from "@/components/TraceabilityTimeline";
import WholesaleDashboard from "@/components/WholesaleDashboard";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <GlassNav />
      <HeroSection />
      <StatsSection />
      <CultivarSection />
      <TrustSection />
      <TraceabilityTimeline />
      <WholesaleDashboard />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
