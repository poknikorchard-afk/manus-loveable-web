/*
 * GOLDEN THORN — Navbar Component (Adapted from manus_core)
 * Design: Tropical Luxury Editorial
 * Behavior: Transparent on hero, solid cream on scroll
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, ChevronDown } from 'lucide-react';
import { ManusDialog } from "./ManusDialog";

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Orchard', href: '/orchard' },
  { label: 'The Shop', href: '/shop' },
  { label: 'Trust & Logistics', href: '/logistics' },
  { label: 'Contact', href: '/contact' },
];

const GlassNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWholesaleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoginOpen(true);
  };

  const handleLogin = () => {
    setIsLoginOpen(false);
    // If we are on home, scroll to wholesale, else redirect or show success
    if (location.pathname === '/') {
      document.getElementById("wholesale")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isLight = !scrolled && location.pathname === '/' || (!scrolled && location.pathname === '/orchard');

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isLight
            ? 'bg-transparent'
            : 'bg-[oklch(0.98_0.01_90)] shadow-sm border-b border-[oklch(0.88_0.02_90)]'
          }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 cursor-pointer">
              <div
                className={`w-9 h-9 flex items-center justify-center border transition-colors duration-300 ${isLight ? 'border-[oklch(0.98_0.01_90)]' : 'border-[oklch(0.22_0.06_155)]'
                  }`}
              >
                <span
                  className={`font-serif font-bold text-sm transition-colors duration-300 ${isLight ? 'text-[oklch(0.98_0.01_90)]' : 'text-[oklch(0.22_0.06_155)]'
                    }`}
                >
                  PNO
                </span>
              </div>
              <div>
                <div
                  className={`font-serif font-bold text-base leading-tight transition-colors duration-300 ${isLight ? 'text-white' : 'text-[oklch(0.22_0.06_155)]'
                    }`}
                >
                  Pok Nik Orchard
                </div>
                <div
                  className={`text-[0.6rem] font-sans font-bold tracking-[0.2em] uppercase transition-colors duration-300 ${isLight ? 'text-[oklch(0.78_0.10_75)]' : 'text-[oklch(0.65_0.12_75)]'
                    }`}
                >
                  Durian Estate
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.label} to={link.href}>
                  <span
                    className={`text-[0.7rem] font-sans font-bold tracking-[0.12em] uppercase cursor-pointer transition-colors duration-200 relative group ${isLight
                        ? 'text-white hover:text-[oklch(0.78_0.10_75)]'
                        : location.pathname === link.href
                          ? 'text-[oklch(0.65_0.12_75)]'
                          : 'text-[oklch(0.22_0.06_155)] hover:text-[oklch(0.65_0.12_75)]'
                      }`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-0.5 left-0 h-px bg-[oklch(0.65_0.12_75)] transition-all duration-300 ${location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                  </span>
                </Link>
              ))}
            </nav>

            {/* CTA + Cart */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={handleWholesaleClick}
                className={`text-[0.65rem] font-sans font-bold tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-300 ${isLight
                    ? 'border border-white text-white hover:bg-white hover:text-[oklch(0.22_0.06_155)]'
                    : 'bg-[oklch(0.22_0.06_155)] text-white hover:bg-[oklch(0.32_0.07_155)]'
                  }`}
              >
                Pro Dashboard
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className={`lg:hidden p-2 transition-colors ${isLight ? 'text-white' : 'text-[oklch(0.22_0.06_155)]'
                }`}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-[oklch(0.88_0.02_90)] shadow-lg overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link key={link.label} to={link.href}>
                    <span
                      className={`text-[0.75rem] font-sans font-bold tracking-[0.15em] uppercase cursor-pointer hover:text-[oklch(0.65_0.12_75)] transition-colors ${location.pathname === link.href ? 'text-[oklch(0.65_0.12_75)]' : 'text-[oklch(0.22_0.06_155)]'}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}
                <div className="pt-4 border-t border-[oklch(0.88_0.02_90)]">
                  <button
                    className="w-full text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase px-5 py-3 bg-[oklch(0.22_0.06_155)] text-white"
                    onClick={(e) => {
                      setMobileOpen(false);
                      handleWholesaleClick(e);
                    }}
                  >
                    Pro Dashboard
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ManusDialog
        open={isLoginOpen}
        onOpenChange={setIsLoginOpen}
        onLogin={handleLogin}
        title="Wholesaler Login"
      />
    </>
  );
};

export default GlassNav;
