import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero-orchard.jpg";
import { Button } from "@/components/ui/button";

const telemetryData = [
  { label: "Soil Moisture", value: "18.4%", unit: "" },
  { label: "Ambient Temp", value: "29.2", unit: "°C" },
  { label: "Active Blocks", value: "12", unit: "/40" },
  { label: "Yield Estimate", value: "4.2", unit: "T/ha" },
];

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section ref={ref} id="orchard" className="relative h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={heroImage}
          alt="1,000-acre durian orchard aerial view"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
      </motion.div>

      <div className="relative z-10 container flex flex-col justify-end h-full pb-24 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.3 }}
        >
          <p className="text-label text-primary-foreground/80 mb-4">
            1,000-Acre Certified Origin
          </p>
          <h1 className="text-hero font-serif font-medium text-primary-foreground leading-[0.95] max-w-3xl">
            Precision Durian,
            <br />
            Global Scale
          </h1>
          <p className="mt-6 text-primary-foreground/70 font-sans max-w-lg text-lg leading-relaxed">
            From our estate orchards to the world's finest tables—every fruit traced, 
            every harvest optimized.
          </p>
          <div className="flex gap-4 mt-8">
            <Button variant="hero" size="lg">
              Explore Cultivars
            </Button>
            <Button variant="hero-outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              View Dashboard
            </Button>
          </div>
        </motion.div>

        {/* Telemetry Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1], delay: 0.8 }}
          className="absolute bottom-8 right-8 glass-card max-w-xs hidden lg:block"
        >
          <p className="text-label mb-4">Live Telemetry — Block A12</p>
          <div className="grid grid-cols-2 gap-4">
            {telemetryData.map((item) => (
              <div key={item.label}>
                <p className="text-xs font-sans text-foreground/50">{item.label}</p>
                <p className="text-xl font-sans font-medium text-foreground tabular mt-0.5">
                  {item.value}
                  <span className="text-sm text-foreground/40">{item.unit}</span>
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
