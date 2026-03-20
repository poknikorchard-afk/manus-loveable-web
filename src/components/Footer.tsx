/*
 * GOLDEN THORN — Footer Component (Restored from manus_core)
 * Design: Tropical Luxury Editorial
 * Dark forest green background with gold accents
 */

import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[oklch(0.15_0.05_155)] text-[oklch(0.98_0.01_90)]">
      {/* Top section */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 flex items-center justify-center border border-[oklch(0.65_0.12_75)]">
                <span className="font-serif font-bold text-sm text-[oklch(0.65_0.12_75)]">GT</span>
              </div>
              <div>
                <div className="font-serif font-bold text-base text-white">Golden Thorn</div>
                <div className="text-[0.6rem] font-sans font-bold tracking-[0.2em] uppercase text-[oklch(0.65_0.12_75)]">Durian Estate</div>
              </div>
            </div>
            <p className="text-sm font-sans font-light text-[oklch(0.75_0.02_90)] leading-relaxed mb-6">
              1,000 acres of heritage durian cultivation in the heart of Malaysia. Precision farming, uncompromising quality.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 border border-[oklch(0.32_0.07_155)] flex items-center justify-center text-[oklch(0.75_0.02_90)] hover:border-[oklch(0.65_0.12_75)] hover:text-[oklch(0.65_0.12_75)] transition-colors"
                  onClick={() => {}}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[0.65rem] font-sans font-bold tracking-[0.2em] uppercase text-[oklch(0.65_0.12_75)] mb-5">Navigate</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Our Orchard', href: '#orchard' },
                { label: 'The Shop', href: '#cultivars' },
                { label: 'Trust & Logistics', href: '#traceability' },
                { label: 'Contact Us', href: '#footer' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    <span className="text-sm font-sans font-light text-[oklch(0.75_0.02_90)] hover:text-[oklch(0.65_0.12_75)] transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-[0.65rem] font-sans font-bold tracking-[0.2em] uppercase text-[oklch(0.65_0.12_75)] mb-5">Products</h4>
            <ul className="space-y-3">
              {[
                'Musang King (D197)',
                'Black Thorn (D200)',
                'Red Prawn (D175)',
                'XO Durian',
                'Frozen Pulp',
                'Premium Gift Boxes',
                'B2B Bulk Orders',
              ].map((item) => (
                <li key={item}>
                  <a href="#cultivars">
                    <span className="text-sm font-sans font-light text-[oklch(0.75_0.02_90)] hover:text-[oklch(0.65_0.12_75)] transition-colors cursor-pointer">
                      {item}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="footer">
            <h4 className="text-[0.65rem] font-sans font-bold tracking-[0.2em] uppercase text-[oklch(0.65_0.12_75)] mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={14} className="text-[oklch(0.65_0.12_75)] mt-0.5 shrink-0" />
                <span className="text-sm font-sans font-light text-[oklch(0.75_0.02_90)] leading-relaxed">
                  Lot 88, Jalan Ladang Emas,<br />
                  Raub, Pahang 27600,<br />
                  Malaysia
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={14} className="text-[oklch(0.65_0.12_75)] shrink-0" />
                <span className="text-sm font-sans font-light text-[oklch(0.75_0.02_90)]">+60 9-355 8800</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={14} className="text-[oklch(0.65_0.12_75)] shrink-0" />
                <span className="text-sm font-sans font-light text-[oklch(0.75_0.02_90)]">export@goldenthorn.my</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Gold rule */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-[oklch(0.65_0.12_75)] to-transparent opacity-30" />
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans font-light text-[oklch(0.55_0.015_90)]">
            © 2026 Durian Global Elite. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Export Compliance'].map((item) => (
              <span key={item} className="text-xs font-sans font-light text-[oklch(0.55_0.015_90)] hover:text-[oklch(0.65_0.12_75)] cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
          <div className="flex gap-3 items-center">
            <span className="text-[0.6rem] font-sans font-bold tracking-[0.15em] uppercase text-[oklch(0.45_0.01_90)]">Certified</span>
            {['MyGAP', 'GlobalGAP', 'Halal'].map((cert) => (
              <span key={cert} className="text-[0.6rem] font-sans font-bold tracking-[0.1em] px-2 py-0.5 border border-[oklch(0.65_0.12_75)] text-[oklch(0.65_0.12_75)]">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
