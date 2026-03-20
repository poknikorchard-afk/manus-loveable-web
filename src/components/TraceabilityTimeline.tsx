import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { lookupBatch, type BatchInfo } from "@/lib/data";

interface TraceabilityTimelineProps {
  batchCode?: string;
  hideHeader?: boolean;
}

const TraceabilityTimeline = ({ batchCode = "A12-25", hideHeader = false }: TraceabilityTimelineProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [batchInfo, setBatchInfo] = useState<BatchInfo | null>(null);

  useEffect(() => {
    // Fetch batch info when batchCode changes
    lookupBatch(batchCode).then(setBatchInfo);
  }, [batchCode]);

  const stages = batchInfo ? [
    {
      label: "Harvested",
      detail: `${batchInfo.orchardBlock} — Harvested ${batchInfo.harvestDate} 04:00 AM`,
      sub: batchInfo.harvestTeam,
      time: "Day 0",
    },
    {
      label: "Cold-Chain Processing",
      detail: `Processing Center — ${batchInfo.processingDate} 06:30 AM`,
      sub: `Quality Score: ${batchInfo.qualityScore}. Certifications: ${batchInfo.certifications.join(", ")}`,
      time: "Day 0",
    },
    {
      label: "Nitrogen Freezing",
      detail: `Flash-frozen around ${new Date(batchInfo.frozenAt).toLocaleTimeString()} (-80°C)`,
      sub: "Locks in flavor compounds at molecular level",
      time: "Day 0",
    },
    {
      label: "Global Delivery",
      detail: `Temperature-controlled logistics — Batch: ${batchInfo.batchCode}`,
      sub: `Arrives within 48 hours. Variety: ${batchInfo.cultivar}`,
      time: "Day 1-2",
    },
  ] : [
    {
      label: "Harvested",
      detail: "Loading origin block...",
      sub: "Hand-picked at peak ripeness by trained harvesters",
      time: "Day 0",
    },
    {
      label: "Cold-Chain Processing",
      detail: "Loading processing logs...",
      sub: "Graded, weighed, and quality-inspected within 2 hours",
      time: "Day 0",
    },
    {
      label: "Nitrogen Freezing",
      detail: "Loading freeze data...",
      sub: "Locks in flavor compounds at molecular level",
      time: "Day 0",
    },
    {
      label: "Global Delivery",
      detail: "Temperature-controlled logistics",
      sub: "Arrives within 48 hours to premium markets worldwide",
      time: "Day 1-2",
    },
  ];

  return (
    <section id="traceability" className="py-24 md:py-32 bg-secondary/5">
      <div className="container">
        {!hideHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            className="mb-16"
          >
            <p className="text-label mb-3">Full Traceability</p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground">
              Tree to Table
            </h2>
            <p className="mt-4 text-muted-foreground font-sans max-w-lg">
              Every fruit carries its origin story. Hover to reveal the journey.
            </p>
          </motion.div>
        )}

        <div className="relative max-w-2xl mx-auto">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.2, 0, 0, 1] }}
            className="absolute left-6 top-0 bottom-0 w-px bg-foreground/10 origin-top"
          />

          <div className="space-y-0">
            {stages.map((stage, i) => (
              <motion.div
                key={stage.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.2, 0, 0, 1], delay: i * 0.15 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative pl-16 py-8 cursor-pointer group"
              >
                {/* Node */}
                <div
                  className={`absolute left-[18px] top-10 h-3 w-3 rounded-full border-2 luxury-transition ${
                    hoveredIndex === i
                      ? "bg-primary border-primary scale-125"
                      : "bg-background border-foreground/20"
                  }`}
                />

                <p className="text-xs font-sans text-muted-foreground tabular">{stage.time}</p>
                <h3 className="font-serif text-xl font-medium text-foreground mt-1">{stage.label}</h3>

                {/* Reveal card */}
                <motion.div
                  initial={false}
                  animate={{
                    height: hoveredIndex === i ? "auto" : 0,
                    opacity: hoveredIndex === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
                  className="overflow-hidden"
                >
                  <div className="glass-card mt-3 p-4">
                    <p className="text-sm font-sans font-medium text-foreground">
                      {stage.detail}
                    </p>
                    <p className="text-xs font-sans text-muted-foreground mt-1">
                      {stage.sub}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TraceabilityTimeline;
