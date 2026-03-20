/*
 * GOLDEN THORN — The Shop Page (Restored from manus_core)
 * Design: Tropical Luxury Editorial + Lovable UI Texture
 * Sections: D2C Store with flavor filter, B2B RFQ Portal
 */

import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Building2, ShoppingBag, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react';
import GlassNav from '../components/GlassNav';
import Footer from '../components/Footer';
import CultivarCard from '../components/CultivarCard';
import ProductDetailDialog from '../components/ProductDetailDialog';
import { products, submitRFQ, type DurianProduct, type RFQPayload } from '../lib/data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { toast } from 'sonner';

// ─── Flavor Filter ────────────────────────────────────────────────────────────
interface FlavorFilter {
  sweetness: 'any' | 'low' | 'high';
  bitterness: 'any' | 'low' | 'high';
  creaminess: 'any' | 'low' | 'high';
  inStockOnly: boolean;
  maxPrice: number;
}

function filterProducts(prods: DurianProduct[], filters: FlavorFilter): DurianProduct[] {
  return prods.filter((p) => {
    if (filters.inStockOnly && !p.inStock) return false;
    if (p.pricePerKg > filters.maxPrice) return false;
    if (filters.sweetness === 'low' && p.flavorProfile.sweetness > 3) return false;
    if (filters.sweetness === 'high' && p.flavorProfile.sweetness < 4) return false;
    if (filters.bitterness === 'low' && p.flavorProfile.bitterness > 2) return false;
    if (filters.bitterness === 'high' && p.flavorProfile.bitterness < 3) return false;
    if (filters.creaminess === 'low' && p.flavorProfile.creaminess > 3) return false;
    if (filters.creaminess === 'high' && p.flavorProfile.creaminess < 4) return false;
    return true;
  });
}

// ─── D2C Store ────────────────────────────────────────────────────────────────
function D2CStore() {
  const [filters, setFilters] = useState<FlavorFilter>({
    sweetness: 'any',
    bitterness: 'any',
    creaminess: 'any',
    inStockOnly: false,
    maxPrice: 200,
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<DurianProduct | null>(null);
  const filtered = filterProducts(products, filters);
  useScrollReveal();

  const FilterToggle = ({
    label,
    field,
    value,
  }: {
    label: string;
    field: keyof Pick<FlavorFilter, 'sweetness' | 'bitterness' | 'creaminess'>;
    value: 'any' | 'low' | 'high';
  }) => (
    <button
      onClick={() => setFilters((f) => ({ ...f, [field]: value }))}
      className={`text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase px-3 py-1.5 border transition-all duration-300 ${
        filters[field] === value
          ? 'bg-[oklch(0.22_0.06_155)] border-[oklch(0.22_0.06_155)] text-white'
          : 'border-[oklch(0.88_0.02_90)] text-[oklch(0.52_0.02_65)] hover:border-[oklch(0.22_0.06_155)]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      {/* Filter bar */}
      <div className="bg-white/80 backdrop-blur-md border-b border-[oklch(0.88_0.02_90)] sticky top-20 z-30">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="hidden md:flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Sweet</span>
                  <div className="flex gap-1">
                    <FilterToggle label="Any" field="sweetness" value="any" />
                    <FilterToggle label="Mild" field="sweetness" value="low" />
                    <FilterToggle label="Rich" field="sweetness" value="high" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Bitter</span>
                  <div className="flex gap-1">
                    <FilterToggle label="Any" field="bitterness" value="any" />
                    <FilterToggle label="Low" field="bitterness" value="low" />
                    <FilterToggle label="Bold" field="bitterness" value="high" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Texture</span>
                  <div className="flex gap-1">
                    <FilterToggle label="Any" field="creaminess" value="any" />
                    <FilterToggle label="Dry" field="creaminess" value="low" />
                    <FilterToggle label="Creamy" field="creaminess" value="high" />
                  </div>
                </div>
              </div>

              <button
                className="md:hidden flex items-center gap-2 text-[0.7rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.22_0.06_155)]"
                onClick={() => setFilterOpen(!filterOpen)}
              >
                <Filter size={14} />
                Filter
                <ChevronDown size={12} className={`transition-transform ${filterOpen ? 'rotate-180' : ''}`} />
              </button>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) => setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))}
                  className="w-3.5 h-3.5 accent-[oklch(0.22_0.06_155)]"
                />
                <span className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">In Stock Only</span>
              </label>
            </div>

            <div className="text-xs font-sans text-[oklch(0.52_0.02_65)]">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            </div>
          </div>

          <AnimatePresence>
          {filterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden pb-4 flex flex-col gap-4 overflow-hidden"
            >
              {(['sweetness', 'bitterness', 'creaminess'] as const).map((field) => (
                <div key={field} className="flex items-center gap-3">
                  <span className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] w-16">{field}</span>
                  <div className="flex gap-1">
                    {(['any', 'low', 'high'] as const).map((v) => (
                      <FilterToggle key={v} label={v} field={field} value={v} />
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="font-serif font-bold text-2xl text-[oklch(0.22_0.06_155)] mb-3">No products match your filters</div>
            <p className="text-sm font-sans font-light text-[oklch(0.52_0.02_65)] mb-6">Try adjusting the flavor profile filters above.</p>
            <button
              onClick={() => setFilters({ sweetness: 'any', bitterness: 'any', creaminess: 'any', inStockOnly: false, maxPrice: 200 })}
              className="border border-[oklch(0.22_0.06_155)] px-6 py-3 text-xs font-sans font-bold tracking-widest uppercase hover:bg-[oklch(0.22_0.06_155)] hover:text-white transition-all"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, i) => (
              <div key={product.id} className="gt-reveal">
                <CultivarCard 
                  name={product.name}
                  origin={product.origin}
                  image={product.image}
                  price={`RM ${product.pricePerKg.toFixed(2)}`}
                  isPremium={product.badge === 'Reserve' || product.rating >= 4.8}
                  flavorProfile={[
                    { axis: "Sweetness", value: product.flavorProfile.sweetness * 20 },
                    { axis: "Bitterness", value: product.flavorProfile.bitterness * 20 },
                    { axis: "Creaminess", value: product.flavorProfile.creaminess * 20 },
                    { axis: "Dryness", value: (product.flavorProfile.dryness || 1) * 20 },
                  ]}
                  index={i}
                  onClick={() => setSelectedProduct(product)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <ProductDetailDialog
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p) => toast.success(`${p.name} added to cart!`)}
        onBuyNow={(p) => toast.info(`Starting checkout for ${p.name}`)}
      />

      {/* Variable weight info */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pb-12">
        <div className="bg-[oklch(0.94_0.015_90)] p-6 border-l-4 border-[oklch(0.65_0.12_75)] gt-reveal">
          <div className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.65_0.12_75)] mb-2">Variable Weight Pricing</div>
          <p className="text-sm font-sans font-light text-[oklch(0.38_0.015_65)] leading-relaxed">
            Durian is priced per kilogram. Each fruit varies in weight — the final invoice will reflect the actual weight of your order, confirmed after harvest and packing.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── B2B RFQ Portal ───────────────────────────────────────────────────────────
function B2BPortal() {
  const [form, setForm] = useState<RFQPayload>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    country: '',
    productId: '',
    quantityKg: 0,
    deliveryDate: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [loading, setLoading] = useState(false);
  useScrollReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await submitRFQ(form);
    setLoading(false);
    if (result.success) {
      setRefId(result.referenceId);
      setSubmitted(true);
    } else {
      toast.error('Submission failed. Please try again.');
    }
  };

  const inputClass = "w-full px-4 py-3 border border-[oklch(0.88_0.02_90)] bg-white/50 text-sm font-sans text-[oklch(0.22_0.06_155)] placeholder:text-[oklch(0.52_0.02_65)] focus:outline-none focus:border-[oklch(0.65_0.12_75)] transition-all";
  const labelClass = "block text-[0.65rem] font-sans font-bold tracking-[0.12em] uppercase text-[oklch(0.52_0.02_65)] mb-1.5";

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
        <div className="lg:col-span-2 gt-reveal">
          <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-4">Wholesale & Export</div>
          <h2 className="font-serif font-bold text-4xl text-[oklch(0.22_0.06_155)] leading-tight mb-6">
            B2B Request
            <br />
            <span className="italic font-normal text-[oklch(0.65_0.12_75)]">for Quotation.</span>
          </h2>
          <p className="text-sm font-sans font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-8">
            Golden Thorn supplies premium durian to distributors, retailers, and food manufacturers across 10+ countries.
          </p>

          <div className="space-y-4">
            {[
              { label: 'Minimum Order', value: '500 kg per cultivar' },
              { label: 'Lead Time', value: '7–14 days' },
              { label: 'Incoterms', value: 'FOB Port Klang / CIF' },
              { label: 'Certifications', value: 'MyGAP, GlobalGAP, Halal' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-start gap-4 pb-3 border-b border-[oklch(0.88_0.02_90)]">
                <span className="text-[0.65rem] font-sans font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">{label}</span>
                <span className="text-sm font-sans text-[oklch(0.22_0.06_155)] text-right font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 gt-reveal gt-delay-200">
          <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[oklch(0.22_0.06_155)] p-10 text-center rounded-sm shadow-xl"
            >
              <div className="w-16 h-16 bg-[oklch(0.65_0.12_75)] flex items-center justify-center mx-auto mb-6 rounded-full">
                <CheckCircle2 size={28} className="text-white" />
              </div>
              <div className="font-serif font-bold text-3xl text-white mb-3">RFQ Submitted</div>
              <p className="text-sm font-sans font-light text-white/75 mb-6">Our export team will respond within 24 business hours.</p>
              <div className="inline-block border border-[oklch(0.65_0.12_75)] px-6 py-3 mb-8">
                <div className="text-[0.6rem] font-sans font-bold tracking-[0.15em] uppercase text-[oklch(0.65_0.12_75)] mb-1">Reference ID</div>
                <div className="font-serif font-bold text-xl text-white">{refId}</div>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="block mx-auto border border-white/30 text-white px-8 py-3 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase hover:bg-white hover:text-[oklch(0.22_0.06_155)] transition-all"
              >
                Submit Another RFQ
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Company Name *</label>
                  <input type="text" required value={form.companyName} onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))} className={inputClass} placeholder="Company Ltd." />
                </div>
                <div>
                  <label className={labelClass}>Contact Name *</label>
                  <input type="text" required value={form.contactName} onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))} className={inputClass} placeholder="Your Name" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputClass} placeholder="email@example.com" />
                </div>
                <div>
                  <label className={labelClass}>Country *</label>
                  <input type="text" required value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} className={inputClass} placeholder="Target Country" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Quantity (kg) *</label>
                  <input type="number" required min={500} value={form.quantityKg || ''} onChange={(e) => setForm((f) => ({ ...f, quantityKg: Number(e.target.value) }))} className={inputClass} placeholder="Min. 500" />
                </div>
                <div>
                  <label className={labelClass}>Product *</label>
                  <select required value={form.productId} onChange={(e) => setForm((f) => ({ ...f, productId: e.target.value }))} className={inputClass}>
                    <option value="">Select Product</option>
                    <option value="musang-king">Musang King (Whole)</option>
                    <option value="black-thorn">Black Thorn (Whole)</option>
                    <option value="frozen-pulp">Premium Frozen Pulp</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[oklch(0.22_0.06_155)] text-white py-4 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase hover:bg-[oklch(0.32_0.07_155)] transition-all flex items-center justify-center gap-3"
              >
                {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Submit Request for Quotation"}
              </button>
            </form>
          )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Shop() {
  const [activeTab, setActiveTab] = useState<'d2c' | 'b2b'>('d2c');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'b2b') setActiveTab('b2b');
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen bg-[oklch(0.98_0.01_90)]">
      <GlassNav />

      {/* Page Header */}
      <div className="pt-20 bg-[oklch(0.22_0.06_155)]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[oklch(0.65_0.12_75)] font-sans font-bold tracking-[0.2em] uppercase text-[0.65rem] mb-3">The Transaction Layer</div>
            <h1 className="font-serif font-bold text-5xl text-white mb-4">The Shop</h1>
            <p className="text-sm font-sans font-light text-white/70 max-w-lg leading-relaxed mb-8">
              Direct-to-consumer fresh durian or wholesale B2B procurement for global distributors.
            </p>

            {/* Tab switcher */}
            <div className="flex gap-0 w-fit glass-card !p-0 bg-white/10 backdrop-blur-lg overflow-hidden border border-white/10">
              <button
                onClick={() => setActiveTab('d2c')}
                className={`flex items-center gap-2 px-8 py-4 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase transition-all duration-500 ${
                  activeTab === 'd2c' ? 'bg-[oklch(0.65_0.12_75)] text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <ShoppingBag size={14} />
                D2C Store
              </button>
              <button
                onClick={() => setActiveTab('b2b')}
                className={`flex items-center gap-2 px-8 py-4 text-[0.7rem] font-sans font-bold tracking-[0.15em] uppercase transition-all duration-500 ${
                  activeTab === 'b2b' ? 'bg-[oklch(0.65_0.12_75)] text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Building2 size={14} />
                B2B Wholesale
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {activeTab === 'd2c' ? <D2CStore /> : <B2BPortal />}

      <Footer />
    </div>
  );
}
