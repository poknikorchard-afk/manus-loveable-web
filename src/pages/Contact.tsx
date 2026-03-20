/*
 * GOLDEN THORN — Contact Page (Restored from manus_core)
 * Design: Tropical Luxury Editorial
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import GlassNav from '@/components/GlassNav';
import Footer from '@/components/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { toast } from 'sonner';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  useScrollReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    toast.success('Message sent successfully', {
      description: "Our export team will review your inquiry shortly."
    });
  };

  const inputClass = "w-full px-4 py-3 border border-[oklch(0.88_0.02_90)] bg-white/50 text-sm font-sans text-[oklch(0.22_0.06_155)] placeholder:text-[oklch(0.52_0.02_65)] focus:outline-none focus:border-[oklch(0.65_0.12_75)] transition-all";
  const labelClass = "block text-[0.65rem] font-sans font-bold tracking-[0.12em] uppercase text-[oklch(0.52_0.02_65)] mb-1.5";

  return (
    <div className="min-h-screen bg-[oklch(0.98_0.01_90)]">
      <GlassNav />

      {/* Header */}
      <div className="pt-20 bg-[oklch(0.22_0.06_155)]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-3">Get in Touch</div>
            <h1 className="font-serif font-bold text-5xl text-white mb-4">Contact Us</h1>
            <p className="text-sm font-sans font-light text-white/70 max-w-lg leading-relaxed">
              Whether you're a consumer with a question or a distributor exploring wholesale opportunities — our team is ready to assist.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 gt-reveal">
            <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-4">Our Details</div>
            <h2 className="font-serif font-bold text-3xl text-[oklch(0.22_0.06_155)] mb-8">
              We'd Love to
              <br />
              <span className="italic font-normal text-[oklch(0.65_0.12_75)]">Hear from You.</span>
            </h2>

            <div className="space-y-8">
              {[
                { icon: MapPin, label: 'Estate Address', value: 'Lot 88, Jalan Ladang Emas\nRaub, Pahang 27600\nMalaysia' },
                { icon: Phone, label: 'Phone', value: '+60 9-355 8800\n+60 12-988 7766 (WhatsApp)' },
                { icon: Mail, label: 'Email', value: 'hello@goldenthorn.my\nexport@goldenthorn.my' },
                { icon: Clock, label: 'Office Hours', value: 'Monday–Friday: 8:00–17:00 MYT\nSaturday: 8:00–13:00 MYT' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4 group">
                  <div className="w-12 h-12 bg-white border border-[oklch(0.88_0.02_90)] flex items-center justify-center shrink-0 group-hover:bg-[oklch(0.22_0.06_155)] transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <Icon size={18} className="text-[oklch(0.65_0.12_75)]" />
                  </div>
                  <div>
                    <div className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] mb-1">{label}</div>
                    <div className="text-sm font-sans text-[oklch(0.22_0.06_155)] whitespace-pre-line leading-relaxed">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 gt-reveal gt-delay-200">
            <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[oklch(0.22_0.06_155)] p-12 text-center rounded-sm shadow-xl"
              >
                <div className="w-16 h-16 bg-[oklch(0.65_0.12_75)] flex items-center justify-center mx-auto mb-6 rounded-full">
                  <CheckCircle2 size={28} className="text-white" />
                </div>
                <div className="font-serif font-bold text-3xl text-white mb-4">Message Sent</div>
                <p className="text-sm font-sans font-light text-white/75 max-w-sm mx-auto">
                  Thank you for reaching out. Our team will respond within 1–2 business days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 border border-white/30 text-white px-8 py-3 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase hover:bg-white hover:text-[oklch(0.22_0.06_155)] transition-all"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 lg:p-10 border border-[oklch(0.88_0.02_90)] shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Your Name *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className={inputClass} placeholder="Full Name" />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} className={inputClass} placeholder="email@example.com" />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Subject *</label>
                  <select required value={form.subject} onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))} className={inputClass}>
                    <option value="">Select a subject</option>
                    <option value="order">Order Enquiry</option>
                    <option value="wholesale">Wholesale / B2B</option>
                    <option value="logistics">Shipping & Logistics</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Message *</label>
                  <textarea required value={form.message} onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))} placeholder="How can we help?" rows={6} className={`${inputClass} resize-none`} />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[oklch(0.22_0.06_155)] text-white py-4 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase hover:bg-[oklch(0.32_0.07_155)] transition-all flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      Send Message
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
