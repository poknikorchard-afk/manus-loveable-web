/*
 * GOLDEN THORN — Contact Page
 * Design: Tropical Luxury Editorial
 */

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { toast } from 'sonner';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Message sent successfully');
  };

  const inputClass = "w-full px-4 py-3 border border-[oklch(0.88_0.02_90)] bg-white text-sm font-['Lato'] text-[oklch(0.22_0.06_155)] placeholder:text-[oklch(0.65_0.02_65)] focus:outline-none focus:border-[oklch(0.65_0.12_75)] transition-colors";
  const labelClass = "block text-[0.65rem] font-['Lato'] font-bold tracking-[0.12em] uppercase text-[oklch(0.52_0.02_65)] mb-1.5";

  return (
    <div className="min-h-screen bg-[oklch(0.98_0.01_90)]">
      <Navbar />

      {/* Header */}
      <div className="pt-20 bg-[oklch(0.22_0.06_155)]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-14">
          <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-3">Get in Touch</div>
          <h1 className="font-['Playfair_Display'] font-bold text-5xl text-white mb-4">Contact Us</h1>
          <p className="text-sm font-['Lato'] font-light text-white/70 max-w-lg leading-relaxed">
            Whether you're a consumer with a question or a distributor exploring wholesale opportunities — our team is ready to assist.
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="gt-section-label mb-4 gt-reveal">Our Details</div>
            <h2 className="font-['Playfair_Display'] font-bold text-3xl text-[oklch(0.22_0.06_155)] mb-8 gt-reveal gt-delay-100">
              We'd Love to
              <br />
              <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">Hear from You.</span>
            </h2>

            <div className="space-y-6 gt-reveal gt-delay-200">
              {[
                { icon: MapPin, label: 'Estate Address', value: 'Lot 88, Jalan Ladang Emas\nRaub, Pahang 27600\nMalaysia' },
                { icon: Phone, label: 'Phone', value: '+60 9-355 8800\n+60 12-988 7766 (WhatsApp)' },
                { icon: Mail, label: 'Email', value: 'hello@goldenthorn.my\nexport@goldenthorn.my' },
                { icon: Clock, label: 'Office Hours', value: 'Monday–Friday: 8:00–17:00 MYT\nSaturday: 8:00–13:00 MYT' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 bg-[oklch(0.22_0.06_155)] flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[oklch(0.65_0.12_75)]" />
                  </div>
                  <div>
                    <div className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] mb-1">{label}</div>
                    <div className="text-sm font-['Lato'] text-[oklch(0.22_0.06_155)] whitespace-pre-line">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 gt-reveal gt-delay-200">
            {submitted ? (
              <div className="bg-[oklch(0.22_0.06_155)] p-10 text-center">
                <div className="w-16 h-16 bg-[oklch(0.65_0.12_75)] flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={28} className="text-white" />
                </div>
                <div className="font-['Playfair_Display'] font-bold text-3xl text-white mb-3">Message Sent</div>
                <div className="text-sm font-['Lato'] font-light text-white/75">
                  Thank you for reaching out. Our team will respond within 1–2 business days.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Your Name *</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Ahmad bin Razif" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Subject *</label>
                  <select required value={form.subject} onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))} className={inputClass}>
                    <option value="">Select a subject</option>
                    <option value="order">Order Enquiry</option>
                    <option value="wholesale">Wholesale / B2B</option>
                    <option value="logistics">Shipping & Logistics</option>
                    <option value="certification">Certifications</option>
                    <option value="media">Media & Press</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Message *</label>
                  <textarea required value={form.message} onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell us how we can help..." rows={6} className={`${inputClass} resize-none`} />
                </div>
                <button type="submit" className="w-full gt-btn-primary justify-center py-4">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
