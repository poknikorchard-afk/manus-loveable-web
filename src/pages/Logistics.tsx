/*
 * GOLDEN THORN — Trust & Logistics Page (Restored from manus_core)
 * Design: Tropical Luxury Editorial
 * Sections: Hero, Cold-Chain Process, Certifications Gallery, Shipping Info
 */

import { motion } from 'framer-motion';
import { Snowflake, Truck, Package, ThermometerSnowflake, Globe, Clock, Shield, Award, CheckCircle2, ArrowRight, Leaf } from 'lucide-react';
import GlassNav from '../components/GlassNav';
import Footer from '../components/Footer';
import TrustBadge from '../components/TrustBadge';
import { useScrollReveal } from '../hooks/useScrollReveal';

// ─── Logistics Hero ───────────────────────────────────────────────────────────
function LogisticsHero() {
  return (
    <section className="relative h-[60vh] min-h-[450px] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/cold-chain-Si4K73JVSieDa7mh2iiR9a.webp"
          alt="Golden Thorn cold chain facility"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.05_155)] via-[oklch(0.15_0.05_155)/60%] to-[oklch(0.15_0.05_155)/20%]" />
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8 pb-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-4">Cold-Chain Assurance</div>
          <h1 className="font-serif font-bold text-5xl lg:text-6xl text-white leading-tight mb-4">
            Trust & Logistics
          </h1>
          <p className="text-base font-sans font-light text-white/75 max-w-lg leading-relaxed">
            From harvest to your door — every step of our cold-chain is engineered for one purpose: delivering durian at peak quality.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Cold Chain Process ───────────────────────────────────────────────────────
function ColdChainSection() {
  useScrollReveal();

  const steps = [
    { step: '01', icon: Leaf, title: 'Harvest at Peak Ripeness', time: 'Day 0 · 06:00–10:00', desc: 'Our harvest teams collect only fruits that have naturally fallen. Each fruit is graded and tagged within 30 minutes.' },
    { step: '02', icon: Snowflake, title: 'Nitrogen Flash Freezing', time: 'Day 0 · Within 4 Hours', desc: 'Liquid nitrogen flash freezing at −196°C locks in flavour and texture at the precise moment of peak ripeness.' },
    { step: '03', icon: Package, title: 'Vacuum Sealing & Packaging', time: 'Day 0 · Processing Centre', desc: 'Frozen pulp is vacuum-sealed in food-grade packaging. All units carry the unique batch provenance code.' },
    { step: '04', icon: ThermometerSnowflake, title: 'Cold Storage at −18°C', time: 'Day 0–7 · Estate Warehouse', desc: 'Stored in our 2,000-tonne capacity warehouse with IoT temperature monitoring and automated alerts.' },
    { step: '05', icon: Truck, title: 'Refrigerated Transport', time: 'Day 1–3 · Domestic Leg', desc: 'Fleet of −18°C refrigerated trucks for transport to Port Klang or KLIA Cargo with full temperature logs.' },
    { step: '06', icon: Globe, title: 'Global Delivery', time: 'Day 3–14 · Global', desc: 'Certified cold-chain air freight or reefer container sea freight handling export documentation end-to-end.' },
  ];

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 gt-reveal">
          <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-3">The Process</div>
          <h2 className="font-serif font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)]">
            −18°C. From Harvest
            <br />
            <span className="italic font-normal text-[oklch(0.65_0.12_75)]">to Your Door.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-[oklch(0.88_0.02_90)] -translate-x-1/2 hidden md:block" />
          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={step.step} className={`relative flex flex-col lg:flex-row gap-8 gt-reveal ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className={`flex items-center gap-4 mb-3 ${i % 2 === 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                    <div className="w-12 h-12 bg-[oklch(0.22_0.06_155)] flex items-center justify-center shrink-0">
                      <step.icon size={20} className="text-[oklch(0.65_0.12_75)]" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-2xl text-[oklch(0.22_0.06_155)]">{step.title}</h3>
                      <div className="text-[0.65rem] font-sans font-bold tracking-widest uppercase text-[oklch(0.65_0.12_75)]">{step.time}</div>
                    </div>
                  </div>
                  <p className="text-sm font-sans font-light text-[oklch(0.38_0.015_65)] leading-relaxed">{step.desc}</p>
                </div>
                <div className="hidden lg:flex flex-1 items-center justify-center pointer-events-none">
                  <span className="font-serif font-bold text-8xl text-[oklch(0.22_0.06_155)/10%]">{step.step}</span>
                </div>
                <div className="absolute left-6 lg:left-1/2 top-6 w-3 h-3 bg-[oklch(0.65_0.12_75)] rounded-full -translate-x-1/2 hidden md:block border-4 border-white shadow-sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Temperature Guarantee ────────────────────────────────────────────────────
function TempGuaranteeSection() {
  useScrollReveal();

  return (
    <section className="py-16 bg-[oklch(0.22_0.06_155)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            { icon: ThermometerSnowflake, value: '−18°C', label: 'Storage Temperature', desc: 'Maintained through the entire supply chain' },
            { icon: Clock, value: '<4 hrs', label: 'Harvest to Freeze', desc: 'From tree to nitrogen freezing in under 4 hours' },
            { icon: Shield, value: '100%', label: 'Temperature Guarantee', desc: 'Full refund if cold-chain is compromised' },
          ].map(({ icon: Icon, value, label, desc }, i) => (
            <div key={label} className={`text-center p-8 border border-[oklch(0.32_0.07_155)] gt-reveal gt-delay-${(i + 1) * 100} hover:border-[oklch(0.65_0.12_75)] transition-all duration-500`}>
              <div className="w-14 h-14 bg-[oklch(0.32_0.07_155)] flex items-center justify-center mx-auto mb-4">
                <Icon size={24} className="text-[oklch(0.65_0.12_75)]" />
              </div>
              <div className="font-serif font-bold text-4xl text-white mb-1">{value}</div>
              <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.1em] uppercase text-[0.65rem] mb-2">{label}</div>
              <p className="text-xs font-sans font-light text-white/60 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Certifications Gallery ───────────────────────────────────────────────────
function CertificationsSection() {
  useScrollReveal();

  const certs = [
    { type: 'mygap' as const, name: 'MyGAP', fullName: 'Malaysian Good Agricultural Practice', issuer: 'DOA Malaysia', certNo: 'MyGAP/PA/2019/001234', validUntil: '2026-12-31', scope: 'Cultivation & Harvesting', desc: 'National standard for safety and sustainability.' },
    { type: 'globalgap' as const, name: 'GlobalGAP', fullName: 'Global Good Agricultural Practice', issuer: 'FoodPLUS GmbH', certNo: 'GGN: 4049928123456', validUntil: '2026-09-30', scope: 'International Export Safety', desc: 'Leading global standard recognised by 130+ countries.' },
    { type: 'halal' as const, name: 'Halal JAKIM', fullName: 'Halal Certification Malaysia', issuer: 'JAKIM', certNo: 'JAKIM/HALAL/2023/0089', validUntil: '2025-12-31', scope: 'Full Production Chain', desc: 'Certified covering cultivation, processing, and storage.' },
    { type: 'organic' as const, name: 'SOM Organic', fullName: 'Skim Organik Malaysia', issuer: 'DOA Malaysia', certNo: 'SOM/2021/PA/0456', validUntil: '2026-06-30', scope: 'Select Orchard Blocks', desc: 'Zero synthetic inputs since 2019.' },
  ];

  return (
    <section className="py-24 bg-[oklch(0.94_0.015_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 gt-reveal">
          <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-3">Verified Standards</div>
          <h2 className="font-serif font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)]">
            Our Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certs.map((cert, i) => (
            <div key={cert.name} className={`bg-white p-8 border border-[oklch(0.88_0.02_90)] gt-reveal gt-delay-${(i % 2 + 1) * 100} hover:shadow-lg transition-all`}>
              <div className="flex items-start justify-between gap-4 mb-5">
                <TrustBadge type={cert.type} label={cert.name} sublabel={cert.fullName} size="lg" />
                <div className="text-right shrink-0">
                  <div className="text-[0.6rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Valid Until</div>
                  <div className="text-sm font-sans font-bold text-[oklch(0.22_0.06_155)]">{cert.validUntil}</div>
                </div>
              </div>
              <div className="h-px bg-[oklch(0.88_0.02_90)] mb-5" />
              <p className="text-sm font-sans font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-5">{cert.desc}</p>
              <div className="space-y-2">
                <div className="flex gap-4"><span className="text-[0.6rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] w-24">Issuer</span><span className="text-xs font-sans text-[oklch(0.22_0.06_155)]">{cert.issuer}</span></div>
                <div className="flex gap-4"><span className="text-[0.6rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] w-24">Scope</span><span className="text-xs font-sans text-[oklch(0.22_0.06_155)]">{cert.scope}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Shipping Table ───────────────────────────────────────────────────────────
function ShippingSection() {
  useScrollReveal();

  const regions = [
    { region: 'Malaysia (Peninsular)', method: 'Refrigerated Courier', time: '1–2 days', minOrder: 'None' },
    { region: 'Singapore', method: 'Refrigerated Truck', time: '1–2 days', minOrder: '5 kg' },
    { region: 'China (Major Cities)', method: 'Air Freight', time: '3–5 days', minOrder: '10 kg' },
    { region: 'Hong Kong / Taiwan', method: 'Air Freight (Cold)', time: '2–4 days', minOrder: '10 kg' },
    { region: 'Europe / UK / USA', method: 'Air Freight (Cold)', time: '5–8 days', minOrder: '50 kg' },
  ];

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-14 gt-reveal">
          <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-3">Global Delivery</div>
          <h2 className="font-serif font-bold text-4xl text-[oklch(0.22_0.06_155)]">Shipping to 10+ Markets</h2>
        </div>

        <div className="overflow-x-auto gt-reveal">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[oklch(0.22_0.06_155)]">
                {['Destination', 'Method', 'Transit Time', 'Min. Order'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-[0.6rem] font-sans font-bold tracking-[0.12em] uppercase text-[oklch(0.65_0.12_75)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {regions.map((row, i) => (
                <tr key={row.region} className={`border-b border-[oklch(0.88_0.02_90)] ${i % 2 === 0 ? 'bg-white' : 'bg-[oklch(0.98_0.01_90)]'}`}>
                  <td className="px-5 py-4 text-sm font-sans font-bold text-[oklch(0.22_0.06_155)]">{row.region}</td>
                  <td className="px-5 py-4 text-sm font-sans text-[oklch(0.38_0.015_65)]">{row.method}</td>
                  <td className="px-5 py-4 text-sm font-sans font-bold text-[oklch(0.65_0.12_75)]">{row.time}</td>
                  <td className="px-5 py-4 text-sm font-sans text-[oklch(0.38_0.015_65)]">{row.minOrder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Logistics() {
  return (
    <div className="min-h-screen">
      <GlassNav />
      <LogisticsHero />
      <ColdChainSection />
      <TempGuaranteeSection />
      <CertificationsSection />
      <ShippingSection />
      <Footer />
    </div>
  );
}
