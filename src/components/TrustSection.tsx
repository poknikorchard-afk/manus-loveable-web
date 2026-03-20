/*
 * GOLDEN THORN — TrustSection
 * Design: Tropical Luxury Editorial
 * Displays certification badges and a cold-chain logistics teaser
 */

import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import TrustBadge from './TrustBadge';
import FloatingParticles from './FloatingParticles';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function TrustSection() {
  useScrollReveal();

  return (
    <section className="py-24 bg-[oklch(0.94_0.015_90)] relative overflow-hidden">
      <FloatingParticles count={15} />
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 gt-reveal">
          <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-3">Verified & Certified</div>
          <h2 className="font-serif font-bold text-3xl lg:text-4xl text-[oklch(0.22_0.06_155)]">
            Industrial-Scale Trust
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              type: 'mygap' as const,
              label: 'MyGAP Certified',
              sublabel: 'Good Agricultural Practice',
              desc: 'Independently audited for compliance with national food safety and environmental standards.',
            },
            {
              type: 'globalgap' as const,
              label: 'GlobalGAP',
              sublabel: 'International Standard',
              desc: 'Recognised in over 130 countries for excellence in production safety and responsibility.',
            },
            {
              type: 'halal' as const,
              label: 'Halal Certified',
              sublabel: 'JAKIM Malaysia',
              desc: 'Full Halal certification covering our entire production chain from tree to packaging.',
            },
          ].map(({ type, label, sublabel, desc }, i) => (
            <div key={label} className={`bg-white p-8 border border-[oklch(0.88_0.02_90)] gt-reveal gt-delay-${(i + 1) * 100} hover:shadow-lg transition-all shadow-sm`}>
              <TrustBadge type={type} label={label} sublabel={sublabel} size="lg" />
              <div className="h-px bg-[oklch(0.88_0.02_90)] my-6" />
              <p className="text-sm font-sans font-light text-[oklch(0.38_0.015_65)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Cold chain Teaser */}
        <div className="relative overflow-hidden bg-[oklch(0.22_0.06_155)] gt-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 lg:p-14">
              <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-4">Cold-Chain Assurance</div>
              <h3 className="font-serif font-bold text-3xl text-white mb-6 leading-tight">
                −18°C. From Harvest
                <br />
                <span className="italic font-normal text-[oklch(0.65_0.12_75)]">to Your Door.</span>
              </h3>
              <p className="text-sm font-sans font-light text-white/75 leading-relaxed mb-10">
                Nitrogen-frozen within 4 hours. Our proprietary protocol maintains −18°C from estate to global delivery addresses — guaranteed.
              </p>
              <Link to="/logistics">
                <button className="border border-white/30 text-white px-8 py-3 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase hover:bg-white hover:text-[oklch(0.22_0.06_155)] transition-all flex items-center gap-3">
                  Learn About Cold-Chain
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
            <div className="relative min-h-[300px] lg:min-h-0 bg-[oklch(0.15_0.05_155)] overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/cold-chain-Si4K73JVSieDa7mh2iiR9a.webp"
                alt="Cold Chain Storage"
                className="w-full h-full object-cover opacity-60 hover:scale-105 transition-all duration-1000"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
