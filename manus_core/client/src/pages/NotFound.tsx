/*
 * GOLDEN THORN — 404 Not Found Page
 * Design: Tropical Luxury Editorial
 */

import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[oklch(0.22_0.06_155)] flex flex-col items-center justify-center px-6 text-center">
      <div className="font-['Playfair_Display'] font-bold text-[12rem] leading-none text-white/5 select-none">
        404
      </div>
      <div className="-mt-16 relative z-10">
        <div className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.25em] uppercase text-[oklch(0.65_0.12_75)] mb-4">Page Not Found</div>
        <h1 className="font-['Playfair_Display'] font-bold text-4xl text-white mb-4">
          Lost in the Orchard?
        </h1>
        <p className="text-sm font-['Lato'] font-light text-white/60 max-w-sm leading-relaxed mb-10">
          The page you're looking for doesn't exist or has been moved. Let us guide you back to the estate.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/">
            <button className="gt-btn-gold">
              Return Home
              <ArrowRight size={14} />
            </button>
          </Link>
          <Link href="/shop">
            <button className="gt-btn-outline-light">
              Visit the Shop
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
