/*
 * GOLDEN THORN — Our Orchard Page
 * Design: Tropical Luxury Editorial
 * Sections: Hero, Smart Farming/IoT, Batch Tracker, Orchard Blocks, Sustainability/ESG
 */

import { useState } from 'react';
import { Link } from 'wouter';
import {
  Wifi, Droplets, Sun, Thermometer, BarChart3, Search,
  CheckCircle2, ArrowRight, Leaf, Wind, TreePine, Zap
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { orchardBlocks, lookupBatch } from '../lib/data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { BatchInfo } from '../lib/data';

// ─── Orchard Hero ─────────────────────────────────────────────────────────────
function OrchardHero() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/orchard-workers-dzShZFDdArwUp8yVnDUuKq.webp"
          alt="Golden Thorn Orchard"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.05_155)] via-[oklch(0.15_0.05_155)/50%] to-[oklch(0.15_0.05_155)/20%]" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8 pb-16 w-full">
        <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-4">The Technology Layer</div>
        <h1 className="font-['Playfair_Display'] font-bold text-5xl lg:text-6xl text-white leading-tight mb-4">
          Our Orchard
        </h1>
        <p className="text-base font-['Lato'] font-light text-white/75 max-w-lg leading-relaxed">
          1,000 acres of precision-managed durian cultivation. Where traditional expertise meets cutting-edge agricultural technology.
        </p>
      </div>
    </section>
  );
}

// ─── Smart Farming ────────────────────────────────────────────────────────────
function SmartFarmingSection() {
  useScrollReveal();

  const features = [
    {
      icon: Wifi,
      title: 'IoT Sensor Network',
      stat: '200+',
      statLabel: 'Active Sensors',
      desc: 'Soil moisture, pH, temperature, and nutrient sensors deployed across all five orchard blocks. Real-time data streams to our central dashboard every 15 minutes.',
    },
    {
      icon: Droplets,
      title: 'Automated Irrigation',
      stat: '40%',
      statLabel: 'Water Savings',
      desc: 'AI-driven drip irrigation delivers precise water volumes to each tree based on real-time soil moisture readings. Reduces water consumption by 40% versus conventional methods.',
    },
    {
      icon: Sun,
      title: 'Solar Power Grid',
      stat: '100%',
      statLabel: 'Renewable Energy',
      desc: 'A 2.4MW solar installation powers our entire estate — from irrigation pumps and cold storage to the processing centre and staff facilities.',
    },
    {
      icon: Thermometer,
      title: 'Microclimate Control',
      stat: '±0.5°C',
      statLabel: 'Temperature Precision',
      desc: 'Shade netting, wind breaks, and automated misting systems maintain optimal microclimate conditions for each cultivar block throughout the season.',
    },
    {
      icon: BarChart3,
      title: 'Yield Analytics',
      stat: '94%',
      statLabel: 'Harvest Accuracy',
      desc: 'Machine learning models trained on 15 years of harvest data predict yield, ripeness windows, and optimal harvest timing with 94% accuracy.',
    },
    {
      icon: Zap,
      title: 'Drone Surveillance',
      stat: '2×',
      statLabel: 'Weekly Sweeps',
      desc: 'Multispectral drone surveys detect early signs of disease, pest infestation, and nutritional deficiencies weeks before they become visible to the human eye.',
    },
  ];

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="gt-section-label mb-4 gt-reveal">Smart Farming</div>
            <h2 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)] leading-tight mb-6 gt-reveal gt-delay-100">
              Precision at
              <br />
              <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">Every Scale.</span>
            </h2>
            <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-8 gt-reveal gt-delay-200">
              Our estate operates on a fully integrated precision agriculture platform. Every tree in our 40,000-strong orchard is monitored, measured, and managed with data-driven precision — ensuring consistent quality across every harvest.
            </p>
            <div className="gt-reveal gt-delay-300">
              <Link href="/shop">
                <button className="gt-btn-primary">
                  Shop the Harvest
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div key={f.title} className={`p-5 border border-[oklch(0.88_0.02_90)] bg-white hover:border-[oklch(0.65_0.12_75)] transition-colors group gt-reveal gt-delay-${(i % 4 + 1) * 100}`}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 bg-[oklch(0.94_0.015_90)] flex items-center justify-center shrink-0 group-hover:bg-[oklch(0.22_0.06_155)] transition-colors">
                    <f.icon size={16} className="text-[oklch(0.65_0.12_75)] group-hover:text-[oklch(0.65_0.12_75)]" />
                  </div>
                  <div>
                    <div className="font-['Playfair_Display'] font-bold text-xl text-[oklch(0.22_0.06_155)]">{f.stat}</div>
                    <div className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.65_0.12_75)]">{f.statLabel}</div>
                  </div>
                </div>
                <h3 className="text-sm font-['Lato'] font-bold text-[oklch(0.22_0.06_155)] mb-1">{f.title}</h3>
                <p className="text-xs font-['Lato'] font-light text-[oklch(0.52_0.02_65)] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Orchard Blocks ───────────────────────────────────────────────────────────
function OrchardBlocksSection() {
  useScrollReveal();

  return (
    <section className="py-20 bg-[oklch(0.22_0.06_155)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-3 gt-reveal">Estate Map</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl text-white gt-reveal gt-delay-100">
            Five Orchard Blocks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {orchardBlocks.map((block, i) => (
            <div key={block.id} className={`border border-[oklch(0.32_0.07_155)] p-6 hover:border-[oklch(0.65_0.12_75)] transition-colors gt-reveal gt-delay-${(i + 1) * 100}`}>
              <div className="font-['Playfair_Display'] font-bold text-4xl text-[oklch(0.65_0.12_75)] mb-2">{block.id}</div>
              <div className="text-xs font-['Lato'] font-bold tracking-[0.1em] uppercase text-white mb-3">{block.name}</div>
              <div className="gt-gold-rule mb-3" />
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-[0.65rem] font-['Lato'] text-white/50">Cultivar</span>
                  <span className="text-[0.65rem] font-['Lato'] font-bold text-white">{block.cultivar}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[0.65rem] font-['Lato'] text-white/50">Acres</span>
                  <span className="text-[0.65rem] font-['Lato'] font-bold text-white">{block.acres}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[0.65rem] font-['Lato'] text-white/50">Trees</span>
                  <span className="text-[0.65rem] font-['Lato'] font-bold text-white">{block.trees.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[0.65rem] font-['Lato'] text-white/50">IoT Sensors</span>
                  <span className="text-[0.65rem] font-['Lato'] font-bold text-[oklch(0.65_0.12_75)]">{block.iotSensors}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Batch Tracker ────────────────────────────────────────────────────────────
function BatchTrackerSection() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<BatchInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  useScrollReveal();

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setNotFound(false);
    setResult(null);
    const data = await lookupBatch(code.trim());
    setLoading(false);
    if (data) {
      setResult(data);
    } else {
      setNotFound(true);
    }
  };

  return (
    <section className="py-24 bg-[oklch(0.94_0.015_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="gt-section-label mb-4 gt-reveal">Traceability</div>
            <h2 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)] leading-tight mb-6 gt-reveal gt-delay-100">
              Batch Tracker
              <br />
              <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">From Tree to Table.</span>
            </h2>
            <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-4 gt-reveal gt-delay-200">
              Every Golden Thorn product carries a unique batch code printed on the packaging. Enter it below to see the complete provenance of your durian — harvest date, orchard block, processing timeline, and certifications.
            </p>
            <p className="text-xs font-['Lato'] font-light text-[oklch(0.52_0.02_65)] gt-reveal gt-delay-300">
              <strong>Try a demo:</strong> Enter any code (e.g. GT2508A7) to see a sample trace.
            </p>
          </div>

          <div className="gt-reveal gt-delay-200">
            {/* Search form */}
            <form onSubmit={handleLookup} className="flex gap-0 mb-6">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Enter batch code (e.g. GT2508A7)"
                className="flex-1 px-5 py-3.5 border border-[oklch(0.88_0.02_90)] bg-white text-sm font-['Lato'] text-[oklch(0.22_0.06_155)] placeholder:text-[oklch(0.65_0.02_65)] focus:outline-none focus:border-[oklch(0.65_0.12_75)]"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-3.5 bg-[oklch(0.22_0.06_155)] text-white hover:bg-[oklch(0.32_0.07_155)] transition-colors disabled:opacity-60"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Search size={16} />
                )}
              </button>
            </form>

            {/* Not found */}
            {notFound && (
              <div className="p-5 border border-red-200 bg-red-50 text-sm font-['Lato'] text-red-700">
                Batch code not found. Please check the code on your packaging and try again.
              </div>
            )}

            {/* Result */}
            {result && (
              <div className="bg-white border border-[oklch(0.88_0.02_90)] overflow-hidden">
                <div className="bg-[oklch(0.22_0.06_155)] px-6 py-4 flex items-center justify-between">
                  <div>
                    <div className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.15em] uppercase text-[oklch(0.65_0.12_75)]">Batch Verified</div>
                    <div className="font-['Playfair_Display'] font-bold text-xl text-white">{result.batchCode}</div>
                  </div>
                  <div className="w-10 h-10 bg-[oklch(0.65_0.12_75)] flex items-center justify-center">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  {[
                    { label: 'Cultivar', value: result.cultivar },
                    { label: 'Harvest Date', value: result.harvestDate },
                    { label: 'Orchard Block', value: result.orchardBlock },
                    { label: 'Harvest Team', value: result.harvestTeam },
                    { label: 'Processing Date', value: result.processingDate },
                    { label: 'Frozen At', value: new Date(result.frozenAt).toLocaleString('en-MY') },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start gap-4 pb-3 border-b border-[oklch(0.94_0.015_90)] last:border-0 last:pb-0">
                      <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] shrink-0">{label}</span>
                      <span className="text-sm font-['Lato'] text-[oklch(0.22_0.06_155)] text-right">{value}</span>
                    </div>
                  ))}
                  <div className="pt-2">
                    <div className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] mb-2">Certifications</div>
                    <div className="flex flex-wrap gap-2">
                      {result.certifications.map((cert) => (
                        <span key={cert} className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.1em] px-2 py-1 border border-[oklch(0.65_0.12_75)] text-[oklch(0.65_0.12_75)]">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Quality Score</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-[oklch(0.88_0.02_90)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[oklch(0.65_0.12_75)] rounded-full"
                          style={{ width: `${result.qualityScore}%` }}
                        />
                      </div>
                      <span className="font-['Playfair_Display'] font-bold text-lg text-[oklch(0.22_0.06_155)]">{result.qualityScore}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Sustainability / ESG ─────────────────────────────────────────────────────
function SustainabilitySection() {
  useScrollReveal();

  const goals = [
    { icon: TreePine, label: 'Carbon Neutral by 2030', desc: 'Our solar grid and reforestation programme offset 100% of estate emissions. We are on track for full carbon neutrality by 2030.', progress: 72 },
    { icon: Droplets, label: 'Water Stewardship', desc: 'Closed-loop water recycling captures and reuses 85% of irrigation runoff. Zero discharge into natural waterways.', progress: 85 },
    { icon: Leaf, label: 'Biodiversity Corridors', desc: '120 acres of our estate are maintained as wildlife corridors and native forest reserves — home to 40+ bird species.', progress: 100 },
    { icon: Wind, label: 'Zero Chemical Pesticides', desc: 'Integrated Pest Management (IPM) using biological controls, pheromone traps, and beneficial insects. No synthetic pesticides since 2019.', progress: 100 },
  ];

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="gt-section-label mb-3 gt-reveal">ESG Commitment</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)] gt-reveal gt-delay-100">
            Sustainability at
            <br />
            <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">the Core.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goals.map(({ icon: Icon, label, desc, progress }, i) => (
            <div key={label} className={`p-8 border border-[oklch(0.88_0.02_90)] bg-white gt-reveal gt-delay-${(i + 1) * 100}`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-[oklch(0.22_0.06_155)] flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-[oklch(0.65_0.12_75)]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-['Playfair_Display'] font-bold text-lg text-[oklch(0.22_0.06_155)] mb-1">{label}</h3>
                  <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed">{desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-[oklch(0.88_0.02_90)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[oklch(0.65_0.12_75)] rounded-full transition-all duration-1000"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-sm font-['Playfair_Display'] font-bold text-[oklch(0.22_0.06_155)]">{progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Orchard() {
  return (
    <div className="min-h-screen">
      <Navbar transparent />
      <OrchardHero />
      <SmartFarmingSection />
      <OrchardBlocksSection />
      <BatchTrackerSection />
      <SustainabilitySection />
      <Footer />
    </div>
  );
}
