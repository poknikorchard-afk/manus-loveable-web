/*
 * GOLDEN THORN — Trust & Logistics Page
 * Design: Tropical Luxury Editorial
 * Sections: Hero, Cold-Chain Process, Certifications Gallery, Shipping Info
 */

import { Link } from 'wouter';
import { Snowflake, Truck, Package, ThermometerSnowflake, Globe, Clock, Shield, Award, CheckCircle2, ArrowRight, Leaf } from 'lucide-react';
import Navbar from '../components/Navbar';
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
        <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-4">Cold-Chain Assurance</div>
        <h1 className="font-['Playfair_Display'] font-bold text-5xl lg:text-6xl text-white leading-tight mb-4">
          Trust & Logistics
        </h1>
        <p className="text-base font-['Lato'] font-light text-white/75 max-w-lg leading-relaxed">
          From harvest to your door — every step of our cold-chain is engineered for one purpose: delivering durian at peak quality, every time.
        </p>
      </div>
    </section>
  );
}

// ─── Cold Chain Process ───────────────────────────────────────────────────────
function ColdChainSection() {
  useScrollReveal();

  const steps = [
    {
      step: '01',
      icon: Leaf,
      title: 'Harvest at Peak Ripeness',
      time: 'Day 0 · 06:00–10:00',
      desc: 'Our harvest teams, guided by AI ripeness prediction, collect only fruits that have naturally fallen — the gold standard for durian quality. Each fruit is inspected, graded, and tagged with a unique batch code within 30 minutes of collection.',
    },
    {
      step: '02',
      icon: Snowflake,
      title: 'Nitrogen Flash Freezing',
      time: 'Day 0 · Within 4 Hours',
      desc: 'Harvested fruit is transported to our on-site processing centre and subjected to liquid nitrogen flash freezing at −196°C. This process locks in flavour, texture, and nutritional content at the precise moment of peak ripeness — superior to conventional blast freezing.',
    },
    {
      step: '03',
      icon: Package,
      title: 'Vacuum Sealing & Packaging',
      time: 'Day 0 · Processing Centre',
      desc: 'Frozen pulp is portioned and vacuum-sealed in food-grade, BPA-free packaging. Whole fruits are wrapped in protective foam netting and packed in insulated export cartons. All packaging carries the batch code, cultivar information, and cold-chain handling instructions.',
    },
    {
      step: '04',
      icon: ThermometerSnowflake,
      title: 'Cold Storage at −18°C',
      time: 'Day 0–7 · Estate Warehouse',
      desc: 'Packed products are stored in our 2,000-tonne capacity cold warehouse maintained at −18°C. Temperature is monitored continuously by IoT sensors with automated alerts. Backup generators ensure uninterrupted cold storage.',
    },
    {
      step: '05',
      icon: Truck,
      title: 'Refrigerated Transport',
      time: 'Day 1–3 · Domestic Leg',
      desc: 'Products are loaded onto our fleet of −18°C refrigerated trucks for transport to Port Klang or KLIA Cargo. Temperature logs are maintained throughout the journey and are available for customer review upon request.',
    },
    {
      step: '06',
      icon: Globe,
      title: 'International Cold-Chain Delivery',
      time: 'Day 3–14 · Global',
      desc: 'Export shipments travel via certified cold-chain air freight or reefer container sea freight, depending on destination and order size. We partner with DHL Express, Nippon Express, and COSCO for global cold-chain logistics.',
    },
  ];

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="gt-section-label mb-3 gt-reveal">The Process</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)] gt-reveal gt-delay-100">
            −18°C. From Harvest
            <br />
            <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">to Your Door.</span>
          </h2>
          <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] max-w-xl mx-auto mt-4 leading-relaxed gt-reveal gt-delay-200">
            Our six-step cold-chain protocol is the backbone of Golden Thorn's quality guarantee. Every product you receive has been handled with the same precision as the day it was harvested.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-[oklch(0.88_0.02_90)] -translate-x-1/2 hidden md:block" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={step.step}
                className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 gt-reveal gt-delay-${(i % 3 + 1) * 100} ${
                  i % 2 === 0 ? '' : 'lg:direction-rtl'
                }`}
              >
                {i % 2 === 0 ? (
                  <>
                    <div className="lg:pr-16 lg:text-right">
                      <div className="inline-flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-[oklch(0.22_0.06_155)] flex items-center justify-center">
                          <step.icon size={16} className="text-[oklch(0.65_0.12_75)]" />
                        </div>
                        <div>
                          <div className="font-['Playfair_Display'] font-bold text-2xl text-[oklch(0.22_0.06_155)]">{step.title}</div>
                          <div className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.12em] uppercase text-[oklch(0.65_0.12_75)]">{step.time}</div>
                        </div>
                      </div>
                      <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed">{step.desc}</p>
                    </div>
                    <div className="hidden lg:flex items-center justify-start lg:pl-16">
                      <div className="font-['Playfair_Display'] font-bold text-8xl text-[oklch(0.22_0.06_155)/8%]">{step.step}</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="hidden lg:flex items-center justify-end lg:pr-16">
                      <div className="font-['Playfair_Display'] font-bold text-8xl text-[oklch(0.22_0.06_155)/8%]">{step.step}</div>
                    </div>
                    <div className="lg:pl-16">
                      <div className="inline-flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-[oklch(0.22_0.06_155)] flex items-center justify-center">
                          <step.icon size={16} className="text-[oklch(0.65_0.12_75)]" />
                        </div>
                        <div>
                          <div className="font-['Playfair_Display'] font-bold text-2xl text-[oklch(0.22_0.06_155)]">{step.title}</div>
                          <div className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.12em] uppercase text-[oklch(0.65_0.12_75)]">{step.time}</div>
                        </div>
                      </div>
                      <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed">{step.desc}</p>
                    </div>
                  </>
                )}

                {/* Center dot */}
                <div className="absolute left-6 lg:left-1/2 top-5 w-3 h-3 bg-[oklch(0.65_0.12_75)] rounded-full -translate-x-1/2 hidden md:block" />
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
            { icon: ThermometerSnowflake, value: '−18°C', label: 'Storage Temperature', desc: 'Maintained throughout the entire supply chain' },
            { icon: Clock, value: '<4 hrs', label: 'Harvest to Freeze', desc: 'From tree to nitrogen freezing in under 4 hours' },
            { icon: Shield, value: '100%', label: 'Temperature Guarantee', desc: 'Full refund if cold-chain is compromised in transit' },
          ].map(({ icon: Icon, value, label, desc }, i) => (
            <div key={label} className={`text-center p-8 border border-[oklch(0.32_0.07_155)] gt-reveal gt-delay-${(i + 1) * 100}`}>
              <div className="w-14 h-14 bg-[oklch(0.32_0.07_155)] flex items-center justify-center mx-auto mb-4">
                <Icon size={24} className="text-[oklch(0.65_0.12_75)]" />
              </div>
              <div className="font-['Playfair_Display'] font-bold text-4xl text-white mb-1">{value}</div>
              <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-2">{label}</div>
              <p className="text-xs font-['Lato'] font-light text-white/60">{desc}</p>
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
    {
      type: 'mygap' as const,
      name: 'MyGAP',
      fullName: 'Malaysian Good Agricultural Practice',
      issuer: 'Department of Agriculture Malaysia (DOA)',
      certNo: 'MyGAP/PA/2019/001234',
      validUntil: '2026-12-31',
      scope: 'Durian cultivation, harvesting, and post-harvest handling',
      desc: 'MyGAP is Malaysia\'s national standard for good agricultural practices, ensuring food safety, environmental sustainability, and worker welfare across our entire cultivation operation.',
    },
    {
      type: 'globalgap' as const,
      name: 'GlobalGAP',
      fullName: 'Global Good Agricultural Practice',
      issuer: 'GlobalGAP c/o FoodPLUS GmbH',
      certNo: 'GGN: 4049928123456',
      validUntil: '2026-09-30',
      scope: 'Integrated Farm Assurance — Fruits and Vegetables',
      desc: 'GlobalGAP is the world\'s leading private sector food safety standard, recognised by retailers and food service companies in over 130 countries. Our certification covers the full scope of fruit and vegetable production.',
    },
    {
      type: 'halal' as const,
      name: 'Halal JAKIM',
      fullName: 'Halal Certification Malaysia',
      issuer: 'Jabatan Kemajuan Islam Malaysia (JAKIM)',
      certNo: 'JAKIM/HALAL/2023/0089',
      validUntil: '2025-12-31',
      scope: 'Processing, packaging, and cold storage of durian products',
      desc: 'Our Halal certification from JAKIM — Malaysia\'s central Islamic authority — covers our entire production chain, from cultivation through processing, packaging, and cold-chain logistics.',
    },
    {
      type: 'organic' as const,
      name: 'SOM Organic',
      fullName: 'Skim Organik Malaysia',
      issuer: 'Department of Agriculture Malaysia',
      certNo: 'SOM/2021/PA/0456',
      validUntil: '2026-06-30',
      scope: 'Blocks C and D — Black Thorn and Heritage varieties',
      desc: 'Selected orchard blocks are certified under Malaysia\'s national organic scheme, confirming zero use of synthetic pesticides, herbicides, or chemical fertilisers since 2019.',
    },
  ];

  return (
    <section className="py-24 bg-[oklch(0.94_0.015_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="gt-section-label mb-3 gt-reveal">Verified Standards</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)] gt-reveal gt-delay-100">
            Our Certifications
          </h2>
          <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] max-w-xl mx-auto mt-4 leading-relaxed gt-reveal gt-delay-200">
            Every certification we hold is independently audited and publicly verifiable. We believe in complete transparency — our customers deserve to know exactly what standards their durian is grown to.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certs.map(({ type, name, fullName, issuer, certNo, validUntil, scope, desc }, i) => (
            <div key={name} className={`bg-white p-8 border border-[oklch(0.88_0.02_90)] gt-reveal gt-delay-${(i % 2 + 1) * 100}`}>
              <div className="flex items-start justify-between gap-4 mb-5">
                <TrustBadge type={type} label={name} sublabel={fullName} size="lg" />
                <div className="text-right shrink-0">
                  <div className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Valid Until</div>
                  <div className="text-sm font-['Lato'] font-bold text-[oklch(0.22_0.06_155)]">{validUntil}</div>
                </div>
              </div>

              <div className="gt-gold-rule mb-5" />

              <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-5">{desc}</p>

              <div className="space-y-2.5">
                {[
                  { label: 'Issuing Body', value: issuer },
                  { label: 'Certificate No.', value: certNo },
                  { label: 'Scope', value: scope },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-4">
                    <span className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] w-24 shrink-0 pt-0.5">{label}</span>
                    <span className="text-xs font-['Lato'] text-[oklch(0.22_0.06_155)]">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2">
                <CheckCircle2 size={14} className="text-[oklch(0.65_0.12_75)]" />
                <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.08em] uppercase text-[oklch(0.65_0.12_75)]">Independently Audited · Publicly Verifiable</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Shipping Info ────────────────────────────────────────────────────────────
function ShippingSection() {
  useScrollReveal();

  const regions = [
    { region: 'Malaysia (Peninsular)', method: 'Refrigerated Courier', time: '1–2 business days', minOrder: 'No minimum', notes: 'Same-day delivery available in KL/Selangor' },
    { region: 'Malaysia (Sabah/Sarawak)', method: 'Air Freight (Cold)', time: '2–3 business days', minOrder: '5 kg', notes: 'Dry ice packaging included' },
    { region: 'Singapore', method: 'Refrigerated Truck', time: '1–2 business days', minOrder: '5 kg', notes: 'SFA-compliant import documentation included' },
    { region: 'China (Major Cities)', method: 'Air Freight + Local Cold Chain', time: '3–5 business days', minOrder: '10 kg', notes: 'GACC-registered facility. Customs clearance included.' },
    { region: 'Hong Kong / Taiwan', method: 'Air Freight (Cold)', time: '2–4 business days', minOrder: '10 kg', notes: 'Phytosanitary certificate included' },
    { region: 'Japan / South Korea', method: 'Air Freight (Cold)', time: '3–5 business days', minOrder: '10 kg', notes: 'JAS/KFDA import compliance documentation' },
    { region: 'Middle East (UAE, KSA)', method: 'Air Freight (Cold)', time: '4–6 business days', minOrder: '20 kg', notes: 'Halal certificate and SASO compliance' },
    { region: 'Europe / UK', method: 'Air Freight + Reefer', time: '5–7 business days', minOrder: '50 kg', notes: 'EU phytosanitary and customs clearance' },
    { region: 'Australia / New Zealand', method: 'Air Freight (Cold)', time: '4–6 business days', minOrder: '20 kg', notes: 'DAFF biosecurity compliance. Heat treatment available.' },
    { region: 'USA / Canada', method: 'Air Freight (Cold)', time: '5–8 business days', minOrder: '50 kg', notes: 'FDA Prior Notice required. USDA APHIS compliance.' },
  ];

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="gt-section-label mb-3 gt-reveal">Global Delivery</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl text-[oklch(0.22_0.06_155)] gt-reveal gt-delay-100">
            Shipping to 10+ Markets
          </h2>
        </div>

        <div className="overflow-x-auto gt-reveal gt-delay-200">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[oklch(0.22_0.06_155)]">
                {['Destination', 'Method', 'Transit Time', 'Min. Order', 'Notes'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-[0.6rem] font-['Lato'] font-bold tracking-[0.12em] uppercase text-[oklch(0.65_0.12_75)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {regions.map((row, i) => (
                <tr key={row.region} className={`border-b border-[oklch(0.88_0.02_90)] ${i % 2 === 0 ? 'bg-white' : 'bg-[oklch(0.98_0.01_90)]'}`}>
                  <td className="px-5 py-4 text-sm font-['Lato'] font-bold text-[oklch(0.22_0.06_155)]">{row.region}</td>
                  <td className="px-5 py-4 text-sm font-['Lato'] text-[oklch(0.38_0.015_65)]">{row.method}</td>
                  <td className="px-5 py-4 text-sm font-['Lato'] font-bold text-[oklch(0.65_0.12_75)]">{row.time}</td>
                  <td className="px-5 py-4 text-sm font-['Lato'] text-[oklch(0.38_0.015_65)]">{row.minOrder}</td>
                  <td className="px-5 py-4 text-xs font-['Lato'] font-light text-[oklch(0.52_0.02_65)]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 text-center gt-reveal gt-delay-300">
          <p className="text-sm font-['Lato'] font-light text-[oklch(0.52_0.02_65)] mb-6">
            Need shipping to a destination not listed? Contact our export team for a custom logistics solution.
          </p>
          <Link href="/contact">
            <button className="gt-btn-primary">
              Contact Export Team
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Logistics() {
  return (
    <div className="min-h-screen">
      <Navbar transparent />
      <LogisticsHero />
      <ColdChainSection />
      <TempGuaranteeSection />
      <CertificationsSection />
      <ShippingSection />
      <Footer />
    </div>
  );
}
