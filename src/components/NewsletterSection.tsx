/*
 * GOLDEN THORN — NewsletterSection
 * Design: Tropical Luxury Editorial
 * Harvest notification sign-up
 */

import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion, AnimatePresence } from 'framer-motion';

export default function NewsletterSection() {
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
        <div className="max-w-2xl mx-auto text-center gt-reveal">
           <div className="text-[oklch(0.65_0.12_75)] text-lg mb-8 uppercase tracking-[0.2em] font-bold">✦</div>
          <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-4">Harvest Notifications</div>
          <h2 className="font-serif font-bold text-4xl text-[oklch(0.22_0.06_155)] mb-4">
            Be First to Know
            <br />
            <span className="italic font-normal text-[oklch(0.65_0.12_75)]">When the Season Opens.</span>
          </h2>
          <p className="text-sm font-sans font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-10">
            Musang King and Black Thorn seasons are short. Join our notification list for early access and exclusive estate updates.
          </p>

          <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 bg-[oklch(0.22_0.06_155)] text-white shadow-xl"
            >
              <div className="text-[oklch(0.65_0.12_75)] text-3xl mb-3">✓</div>
              <div className="font-serif font-bold text-xl mb-1">You're on the list.</div>
              <p className="text-sm font-sans font-light text-white/70">We'll notify you when the next harvest opens.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 shadow-sm">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-5 py-4 border border-[oklch(0.88_0.02_90)] bg-white text-sm font-sans text-[oklch(0.22_0.06_155)] placeholder:text-[oklch(0.65_0.02_65)] focus:outline-none focus:border-[oklch(0.65_0.12_75)]"
              />
              <button 
                type="submit" 
                className="bg-[oklch(0.22_0.06_155)] text-white px-8 py-4 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase hover:bg-[oklch(0.32_0.07_155)] transition-all"
              >
                Join the List
              </button>
            </form>
          )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
