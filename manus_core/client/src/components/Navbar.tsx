/*
 * GOLDEN THORN — Navbar Component
 * Design: Tropical Luxury Editorial
 * Behavior: Transparent on hero, solid cream on scroll
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ShoppingCart, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Orchard', href: '/orchard' },
  {
    label: 'The Shop',
    href: '/shop',
    children: [
      { label: 'D2C Store', href: '/shop' },
      { label: 'B2B Wholesale', href: '/shop?tab=b2b' },
    ],
  },
  { label: 'Trust & Logistics', href: '/logistics' },
  { label: 'Contact', href: '/contact' },
];

interface NavbarProps {
  transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLight = transparent && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isLight
          ? 'bg-transparent'
          : 'bg-[oklch(0.98_0.01_90)] shadow-sm border-b border-[oklch(0.88_0.02_90)]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <div
                className={`w-9 h-9 flex items-center justify-center border transition-colors duration-300 ${
                  isLight ? 'border-[oklch(0.98_0.01_90)]' : 'border-[oklch(0.22_0.06_155)]'
                }`}
              >
                <span
                  className={`font-['Playfair_Display'] font-bold text-sm transition-colors duration-300 ${
                    isLight ? 'text-[oklch(0.98_0.01_90)]' : 'text-[oklch(0.22_0.06_155)]'
                  }`}
                >
                  GT
                </span>
              </div>
              <div>
                <div
                  className={`font-['Playfair_Display'] font-bold text-base leading-tight transition-colors duration-300 ${
                    isLight ? 'text-white' : 'text-[oklch(0.22_0.06_155)]'
                  }`}
                >
                  Golden Thorn
                </div>
                <div
                  className={`text-[0.6rem] font-['Lato'] font-700 tracking-[0.2em] uppercase transition-colors duration-300 ${
                    isLight ? 'text-[oklch(0.78_0.10_75)]' : 'text-[oklch(0.65_0.12_75)]'
                  }`}
                >
                  Durian Estate
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <Link href={link.href}>
                    <span
                      className={`flex items-center gap-1 text-[0.7rem] font-['Lato'] font-bold tracking-[0.12em] uppercase cursor-pointer transition-colors duration-200 ${
                        isLight
                          ? 'text-white hover:text-[oklch(0.78_0.10_75)]'
                          : 'text-[oklch(0.22_0.06_155)] hover:text-[oklch(0.65_0.12_75)]'
                      }`}
                    >
                      {link.label}
                      <ChevronDown size={12} />
                    </span>
                  </Link>
                  {shopOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-[oklch(0.88_0.02_90)] shadow-lg py-2">
                      {link.children.map((child) => (
                        <Link key={child.label} href={child.href}>
                          <div className="px-4 py-2.5 text-[0.7rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.22_0.06_155)] hover:bg-[oklch(0.94_0.015_90)] hover:text-[oklch(0.65_0.12_75)] transition-colors cursor-pointer">
                            {child.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.label} href={link.href}>
                  <span
                    className={`text-[0.7rem] font-['Lato'] font-bold tracking-[0.12em] uppercase cursor-pointer transition-colors duration-200 relative group ${
                      isLight
                        ? 'text-white hover:text-[oklch(0.78_0.10_75)]'
                        : location === link.href
                        ? 'text-[oklch(0.65_0.12_75)]'
                        : 'text-[oklch(0.22_0.06_155)] hover:text-[oklch(0.65_0.12_75)]'
                    }`}
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[oklch(0.65_0.12_75)] group-hover:w-full transition-all duration-300" />
                  </span>
                </Link>
              )
            )}
          </nav>

          {/* CTA + Cart */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/shop">
              <button
                className={`p-2 transition-colors ${
                  isLight ? 'text-white hover:text-[oklch(0.78_0.10_75)]' : 'text-[oklch(0.22_0.06_155)] hover:text-[oklch(0.65_0.12_75)]'
                }`}
              >
                <ShoppingCart size={18} />
              </button>
            </Link>
            <Link href="/shop?tab=b2b">
              <button
                className={`text-[0.65rem] font-['Lato'] font-bold tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-300 ${
                  isLight
                    ? 'border border-white text-white hover:bg-white hover:text-[oklch(0.22_0.06_155)]'
                    : 'bg-[oklch(0.22_0.06_155)] text-white hover:bg-[oklch(0.32_0.07_155)]'
                }`}
              >
                B2B Enquiry
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`lg:hidden p-2 transition-colors ${
              isLight ? 'text-white' : 'text-[oklch(0.22_0.06_155)]'
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[oklch(0.88_0.02_90)] shadow-lg">
          <div className="px-6 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                <span
                  className="text-[0.75rem] font-['Lato'] font-bold tracking-[0.15em] uppercase text-[oklch(0.22_0.06_155)] cursor-pointer hover:text-[oklch(0.65_0.12_75)] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="pt-4 border-t border-[oklch(0.88_0.02_90)]">
              <Link href="/shop?tab=b2b">
                <button
                  className="w-full text-[0.7rem] font-['Lato'] font-bold tracking-[0.15em] uppercase px-5 py-3 bg-[oklch(0.22_0.06_155)] text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  B2B Enquiry
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
