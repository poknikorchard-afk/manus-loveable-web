/*
 * GOLDEN THORN — Homepage
 * Design: Tropical Luxury Editorial
 * Sections: Hero, Live Stats, Featured Products, Orchard Preview, Trust Signals, Newsletter
 */

import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Leaf, Zap, Globe } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DurianCard from '../components/DurianCard';
import TrustBadge from '../components/TrustBadge';
import { products, siteStats } from '../lib/data';
import { useScrollReveal } from '../hooks/useScrollReveal';

// ─── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const duration = 2000;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/hero-orchard-2WmBGzt7wVmdjWNTSqapkg.webp"
          alt="Golden Thorn Orchard"
          className="w-full h-full object-cover"
          style={{ animation: 'kenBurns 20s ease-in-out infinite alternate' }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.05_155)] via-[oklch(0.15_0.05_155)/40%] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0.05_155)/60%] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8 pb-20 w-full">
        <div className="max-w-2xl">
          <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-6 opacity-0 animate-[fadeUp_0.8s_0.2s_ease_forwards]">
            Raub, Pahang · Est. 1987
          </div>
          <h1
            className="font-['Playfair_Display'] font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-6 opacity-0 animate-[fadeUp_0.8s_0.4s_ease_forwards]"
          >
            1,000 Acres of
            <br />
            <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.78_0.10_75)]">Heritage.</span>
            <br />
            A New Era of
            <br />
            Durian.
          </h1>
          <p className="text-base font-['Lato'] font-light text-white/80 leading-relaxed mb-10 max-w-md opacity-0 animate-[fadeUp_0.8s_0.6s_ease_forwards]">
            Malaysia's most technologically advanced durian estate. From IoT-monitored orchards to nitrogen-frozen delivery — precision at every step.
          </p>
          <div className="flex flex-wrap gap-4 opacity-0 animate-[fadeUp_0.8s_0.8s_ease_forwards]">
            <Link href="/shop">
              <button className="gt-btn-gold">
                Shop Premium Durian
                <ArrowRight size={14} />
              </button>
            </Link>
            <Link href="/orchard">
              <button className="gt-btn-outline-light">
                <Play size={13} />
                Explore the Orchard
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2 opacity-0 animate-[fadeUp_1s_1.2s_ease_forwards]">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[oklch(0.65_0.12_75)]" />
        <span className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.2em] uppercase text-white/60 rotate-90 origin-center mt-2">Scroll</span>
      </div>

      <style>{`
        @keyframes kenBurns {
          from { transform: scale(1) translate(0, 0); }
          to { transform: scale(1.08) translate(-1%, -1%); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

// ─── Live Stats Section ───────────────────────────────────────────────────────
function StatsSection() {
  useScrollReveal();

  return (
    <section className="bg-[oklch(0.22_0.06_155)] py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[oklch(0.32_0.07_155)]">
          {siteStats.map((stat, i) => (
            <div key={stat.label} className={`text-center lg:px-8 gt-reveal gt-delay-${(i + 1) * 100}`}>
              <div className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-white mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-1">{stat.label}</div>
              <div className="text-xs font-['Lato'] font-light text-white/60">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Featured Products Carousel ───────────────────────────────────────────────
function FeaturedProducts() {
  const [current, setCurrent] = useState(0);
  const featured = products.slice(0, 4);
  useScrollReveal();

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-14">
          <div className="gt-reveal">
            <div className="gt-section-label mb-3">Our Flagship Cultivars</div>
            <h2 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-[oklch(0.22_0.06_155)] leading-tight">
              The Finest Durians
              <br />
              <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">from our estate.</span>
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-3 gt-reveal gt-delay-200">
            <button
              onClick={() => setCurrent(Math.max(0, current - 1))}
              disabled={current === 0}
              className="w-10 h-10 border border-[oklch(0.22_0.06_155)] flex items-center justify-center text-[oklch(0.22_0.06_155)] hover:bg-[oklch(0.22_0.06_155)] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrent(Math.min(featured.length - 3, current + 1))}
              disabled={current >= featured.length - 3}
              className="w-10 h-10 border border-[oklch(0.22_0.06_155)] flex items-center justify-center text-[oklch(0.22_0.06_155)] hover:bg-[oklch(0.22_0.06_155)] hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
            <Link href="/shop">
              <span className="text-[0.7rem] font-['Lato'] font-bold tracking-[0.12em] uppercase text-[oklch(0.22_0.06_155)] hover:text-[oklch(0.65_0.12_75)] transition-colors cursor-pointer ml-4">
                View All Products →
              </span>
            </Link>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 3).map((product, i) => (
            <div key={product.id} className={`gt-reveal gt-delay-${(i + 1) * 100}`}>
              <DurianCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center lg:hidden">
          <Link href="/shop">
            <button className="gt-btn-primary">
              View All Products
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Orchard Preview ─────────────────────────────────────────────────────────
function OrchardPreview() {
  useScrollReveal();

  return (
    <section className="py-0 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Image */}
        <div className="relative overflow-hidden min-h-[400px] lg:min-h-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/orchard-workers-dzShZFDdArwUp8yVnDUuKq.webp"
            alt="Golden Thorn orchard workers at harvest"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[oklch(0.22_0.06_155)/30%]" />
        </div>

        {/* Content */}
        <div className="bg-[oklch(0.22_0.06_155)] px-10 lg:px-16 py-16 flex flex-col justify-center">
          <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-5 gt-reveal">Technology Layer</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl lg:text-5xl text-white leading-tight mb-6 gt-reveal gt-delay-100">
            Smart Farming
            <br />
            <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.78_0.10_75)]">at Scale.</span>
          </h2>
          <p className="text-sm font-['Lato'] font-light text-white/75 leading-relaxed mb-8 gt-reveal gt-delay-200">
            Our 1,000-acre estate operates on a fully integrated IoT platform — 200+ soil sensors, automated drip irrigation, and solar-powered monitoring stations ensure every tree receives exactly what it needs.
          </p>

          <div className="grid grid-cols-1 gap-4 mb-10 gt-reveal gt-delay-300">
            {[
              { icon: Zap, label: 'IoT Monitoring', desc: '200+ sensors across all blocks' },
              { icon: Leaf, label: 'Solar Powered', desc: '100% renewable energy on-site' },
              { icon: Globe, label: 'Traceability', desc: 'Batch-level tracking from tree to table' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-4 p-4 border border-[oklch(0.32_0.07_155)]">
                <div className="w-10 h-10 bg-[oklch(0.32_0.07_155)] flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[oklch(0.65_0.12_75)]" />
                </div>
                <div>
                  <div className="text-xs font-['Lato'] font-bold tracking-[0.1em] uppercase text-white mb-0.5">{label}</div>
                  <div className="text-xs font-['Lato'] font-light text-white/60">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="gt-reveal gt-delay-400">
            <Link href="/orchard">
              <button className="gt-btn-outline-light">
                Explore the Technology
                <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Trust Signals ────────────────────────────────────────────────────────────
function TrustSection() {
  useScrollReveal();

  return (
    <section className="py-20 bg-[oklch(0.94_0.015_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="gt-section-label mb-3 gt-reveal">Verified & Certified</div>
          <h2 className="font-['Playfair_Display'] font-bold text-3xl lg:text-4xl text-[oklch(0.22_0.06_155)] gt-reveal gt-delay-100">
            Industrial-Scale Trust
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {[
            {
              type: 'mygap' as const,
              label: 'MyGAP Certified',
              sublabel: 'Malaysian Good Agricultural Practice',
              desc: 'Certified by the Department of Agriculture Malaysia for compliance with national food safety and sustainability standards.',
            },
            {
              type: 'globalgap' as const,
              label: 'GlobalGAP',
              sublabel: 'International Standard',
              desc: 'Internationally recognised certification ensuring our produce meets the highest global standards for food safety and environmental responsibility.',
            },
            {
              type: 'halal' as const,
              label: 'Halal Certified',
              sublabel: 'JAKIM Malaysia',
              desc: 'Full Halal certification from JAKIM covering our entire production chain — from cultivation to packaging and cold-chain logistics.',
            },
          ].map(({ type, label, sublabel, desc }, i) => (
            <div key={label} className={`bg-white p-8 gt-reveal gt-delay-${(i + 1) * 100}`}>
              <TrustBadge type={type} label={label} sublabel={sublabel} size="lg" />
              <div className="gt-gold-rule my-5" />
              <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Cold chain teaser */}
        <div className="relative overflow-hidden bg-[oklch(0.22_0.06_155)] gt-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 lg:p-14">
              <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-4">Cold-Chain Assurance</div>
              <h3 className="font-['Playfair_Display'] font-bold text-3xl text-white mb-4">
                −18°C. From Harvest
                <br />
                <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.78_0.10_75)]">to Your Door.</span>
              </h3>
              <p className="text-sm font-['Lato'] font-light text-white/75 leading-relaxed mb-8">
                Nitrogen-frozen within 4 hours of harvest. Our proprietary cold-chain protocol maintains −18°C from our processing centre to your delivery address — anywhere in the world.
              </p>
              <Link href="/logistics">
                <button className="gt-btn-outline-light">
                  Learn About Cold-Chain
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
            <div className="relative min-h-[300px] lg:min-h-0">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/cold-chain-Si4K73JVSieDa7mh2iiR9a.webp"
                alt="Cold chain storage facility"
                className="w-full h-full object-cover opacity-60"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter / CTA ─────────────────────────────────────────────────────────
function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 bg-[oklch(0.98_0.01_90)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="gt-botanical-divider mb-8 gt-reveal">
            <span className="text-[oklch(0.65_0.12_75)] text-lg">✦</span>
          </div>
          <div className="gt-section-label mb-4 gt-reveal">Harvest Notifications</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl text-[oklch(0.22_0.06_155)] mb-4 gt-reveal gt-delay-100">
            Be First to Know
            <br />
            <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">When the Season Opens.</span>
          </h2>
          <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-10 gt-reveal gt-delay-200">
            Musang King and Black Thorn seasons are short and demand is fierce. Join our harvest notification list for early access, wholesale pricing, and exclusive estate updates.
          </p>

          {submitted ? (
            <div className="p-6 bg-[oklch(0.22_0.06_155)] text-white gt-reveal">
              <div className="text-[oklch(0.65_0.12_75)] text-2xl mb-2">✓</div>
              <div className="font-['Playfair_Display'] font-bold text-lg mb-1">You're on the list.</div>
              <div className="text-sm font-['Lato'] font-light text-white/70">We'll notify you when the next harvest season opens.</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-0 gt-reveal gt-delay-300">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-5 py-3.5 border border-[oklch(0.88_0.02_90)] bg-white text-sm font-['Lato'] text-[oklch(0.22_0.06_155)] placeholder:text-[oklch(0.65_0.02_65)] focus:outline-none focus:border-[oklch(0.65_0.12_75)]"
              />
              <button type="submit" className="gt-btn-primary whitespace-nowrap">
                Join the List
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar transparent />
      <HeroSection />
      <StatsSection />
      <FeaturedProducts />
      <OrchardPreview />
      <TrustSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
