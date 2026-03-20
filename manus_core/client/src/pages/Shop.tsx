/*
 * GOLDEN THORN — The Shop Page
 * Design: Tropical Luxury Editorial
 * Sections: D2C Store with flavor filter, B2B RFQ Portal
 */

import { useState, useEffect } from 'react';
import { useSearch } from 'wouter';
import { Filter, Building2, ShoppingBag, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DurianCard from '../components/DurianCard';
import { products, submitRFQ } from '../lib/data';
import type { DurianProduct } from '../components/DurianCard';
import type { RFQPayload } from '../lib/data';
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
      className={`text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase px-3 py-1.5 border transition-colors ${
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
      <div className="bg-white border-b border-[oklch(0.88_0.02_90)] sticky top-20 z-30">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4 flex-wrap">
              {/* Flavor filters */}
              <div className="hidden md:flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Sweet</span>
                  <div className="flex gap-1">
                    <FilterToggle label="Any" field="sweetness" value="any" />
                    <FilterToggle label="Mild" field="sweetness" value="low" />
                    <FilterToggle label="Rich" field="sweetness" value="high" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Bitter</span>
                  <div className="flex gap-1">
                    <FilterToggle label="Any" field="bitterness" value="any" />
                    <FilterToggle label="Low" field="bitterness" value="low" />
                    <FilterToggle label="Bold" field="bitterness" value="high" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">Texture</span>
                  <div className="flex gap-1">
                    <FilterToggle label="Any" field="creaminess" value="any" />
                    <FilterToggle label="Dry" field="creaminess" value="low" />
                    <FilterToggle label="Creamy" field="creaminess" value="high" />
                  </div>
                </div>
              </div>

              {/* Mobile filter toggle */}
              <button
                className="md:hidden flex items-center gap-2 text-[0.7rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.22_0.06_155)]"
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
                <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">In Stock Only</span>
              </label>
            </div>

            <div className="text-xs font-['Lato'] text-[oklch(0.52_0.02_65)]">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            </div>
          </div>

          {/* Mobile expanded filters */}
          {filterOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-4">
              {(['sweetness', 'bitterness', 'creaminess'] as const).map((field) => (
                <div key={field} className="flex items-center gap-3">
                  <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] w-16">{field}</span>
                  <div className="flex gap-1">
                    {(['any', 'low', 'high'] as const).map((v) => (
                      <FilterToggle key={v} label={v} field={field} value={v} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="font-['Playfair_Display'] font-bold text-2xl text-[oklch(0.22_0.06_155)] mb-3">No products match your filters</div>
            <p className="text-sm font-['Lato'] font-light text-[oklch(0.52_0.02_65)] mb-6">Try adjusting the flavor profile filters above.</p>
            <button
              onClick={() => setFilters({ sweetness: 'any', bitterness: 'any', creaminess: 'any', inStockOnly: false, maxPrice: 200 })}
              className="gt-btn-outline"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, i) => (
              <div key={product.id} className={`gt-reveal gt-delay-${(i % 3 + 1) * 100}`}>
                <DurianCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Variable weight info */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pb-12">
        <div className="bg-[oklch(0.94_0.015_90)] p-6 border-l-4 border-[oklch(0.65_0.12_75)]">
          <div className="gt-section-label mb-2">Variable Weight Pricing</div>
          <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed">
            Durian is priced per kilogram. Each fruit varies in weight — the final invoice will reflect the actual weight of your order, confirmed after harvest and packing. You will be notified of the exact weight and final amount before payment is processed.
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

  const inputClass = "w-full px-4 py-3 border border-[oklch(0.88_0.02_90)] bg-white text-sm font-['Lato'] text-[oklch(0.22_0.06_155)] placeholder:text-[oklch(0.65_0.02_65)] focus:outline-none focus:border-[oklch(0.65_0.12_75)] transition-colors";
  const labelClass = "block text-[0.65rem] font-['Lato'] font-bold tracking-[0.12em] uppercase text-[oklch(0.52_0.02_65)] mb-1.5";

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
        {/* Left: Info */}
        <div className="lg:col-span-2">
          <div className="gt-section-label mb-4 gt-reveal">Wholesale & Export</div>
          <h2 className="font-['Playfair_Display'] font-bold text-4xl text-[oklch(0.22_0.06_155)] leading-tight mb-6 gt-reveal gt-delay-100">
            B2B Request
            <br />
            <span className="font-['Playfair_Display'] italic font-400 text-[oklch(0.65_0.12_75)]">for Quotation.</span>
          </h2>
          <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-8 gt-reveal gt-delay-200">
            Golden Thorn supplies premium durian to distributors, retailers, and food manufacturers across 10+ countries. Our B2B team handles export documentation, phytosanitary certificates, and cold-chain logistics end-to-end.
          </p>

          <div className="space-y-4 gt-reveal gt-delay-300">
            {[
              { label: 'Minimum Order', value: '500 kg per cultivar' },
              { label: 'Lead Time', value: '7–14 days from confirmation' },
              { label: 'Payment Terms', value: 'T/T 30% deposit, 70% before shipment' },
              { label: 'Incoterms', value: 'FOB Port Klang / CIF available' },
              { label: 'Certifications', value: 'MyGAP, GlobalGAP, Halal JAKIM' },
              { label: 'Export Markets', value: 'China, Singapore, HK, Japan, UAE, EU' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-start gap-4 pb-3 border-b border-[oklch(0.88_0.02_90)]">
                <span className="text-[0.65rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)]">{label}</span>
                <span className="text-sm font-['Lato'] text-[oklch(0.22_0.06_155)] text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-3 gt-reveal gt-delay-200">
          {submitted ? (
            <div className="bg-[oklch(0.22_0.06_155)] p-10 text-center">
              <div className="w-16 h-16 bg-[oklch(0.65_0.12_75)] flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={28} className="text-white" />
              </div>
              <div className="font-['Playfair_Display'] font-bold text-3xl text-white mb-3">
                RFQ Submitted
              </div>
              <div className="text-sm font-['Lato'] font-light text-white/75 mb-6">
                Your request has been received. Our export team will respond within 24 business hours.
              </div>
              <div className="inline-block border border-[oklch(0.65_0.12_75)] px-6 py-3 mb-8">
                <div className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.15em] uppercase text-[oklch(0.65_0.12_75)] mb-1">Reference ID</div>
                <div className="font-['Playfair_Display'] font-bold text-xl text-white">{refId}</div>
              </div>
              <div>
                <button
                  onClick={() => { setSubmitted(false); setForm({ companyName: '', contactName: '', email: '', phone: '', country: '', productId: '', quantityKg: 0, deliveryDate: '', notes: '' }); }}
                  className="gt-btn-outline-light"
                >
                  Submit Another RFQ
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Company Name *</label>
                  <input
                    type="text"
                    required
                    value={form.companyName}
                    onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))}
                    placeholder="Golden Dragon Trading Co."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Contact Name *</label>
                  <input
                    type="text"
                    required
                    value={form.contactName}
                    onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))}
                    placeholder="Mr. Chen Wei"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="procurement@company.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+86 138 0000 0000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Country / Region *</label>
                <select
                  required
                  value={form.country}
                  onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                  className={inputClass}
                >
                  <option value="">Select destination country</option>
                  {['China', 'Singapore', 'Hong Kong', 'Taiwan', 'Japan', 'South Korea', 'United Arab Emirates', 'Saudi Arabia', 'Australia', 'United Kingdom', 'United States', 'Canada', 'Germany', 'France', 'Other'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Product Required *</label>
                  <select
                    required
                    value={form.productId}
                    onChange={(e) => setForm((f) => ({ ...f, productId: e.target.value }))}
                    className={inputClass}
                  >
                    <option value="">Select product</option>
                    <option value="musang-king-whole">Musang King — Whole Fruit</option>
                    <option value="musang-king-pulp">Musang King — Frozen Pulp</option>
                    <option value="black-thorn-whole">Black Thorn — Whole Fruit</option>
                    <option value="black-thorn-pulp">Black Thorn — Frozen Pulp</option>
                    <option value="red-prawn-whole">Red Prawn — Whole Fruit</option>
                    <option value="mixed-pulp">Mixed Cultivar Pulp (Bulk)</option>
                    <option value="paste-bulk">Durian Paste — Bulk (Food Grade)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Quantity (kg) *</label>
                  <input
                    type="number"
                    required
                    min={500}
                    value={form.quantityKg || ''}
                    onChange={(e) => setForm((f) => ({ ...f, quantityKg: Number(e.target.value) }))}
                    placeholder="Min. 500 kg"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Required Delivery Date</label>
                <input
                  type="date"
                  value={form.deliveryDate}
                  onChange={(e) => setForm((f) => ({ ...f, deliveryDate: e.target.value }))}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Additional Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Packaging requirements, certifications needed, special handling instructions..."
                  rows={4}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full gt-btn-primary justify-center py-4 disabled:opacity-60"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Submit Request for Quotation
                    <ArrowRight size={14} />
                  </>
                )}
              </button>

              <p className="text-xs font-['Lato'] font-light text-[oklch(0.52_0.02_65)] text-center">
                By submitting, you agree to our export terms. Our team will respond within 24 business hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Shop() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const defaultTab = params.get('tab') === 'b2b' ? 'b2b' : 'd2c';
  const [activeTab, setActiveTab] = useState<'d2c' | 'b2b'>(defaultTab);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'b2b') setActiveTab('b2b');
  }, []);

  return (
    <div className="min-h-screen bg-[oklch(0.98_0.01_90)]">
      <Navbar />

      {/* Page Header */}
      <div className="pt-20 bg-[oklch(0.22_0.06_155)]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-14">
          <div className="gt-section-label text-[oklch(0.65_0.12_75)] mb-3">The Transaction Layer</div>
          <h1 className="font-['Playfair_Display'] font-bold text-5xl text-white mb-4">The Shop</h1>
          <p className="text-sm font-['Lato'] font-light text-white/70 max-w-lg leading-relaxed mb-8">
            Direct-to-consumer fresh durian and premium gift boxes, or wholesale B2B procurement for distributors and food manufacturers.
          </p>

          {/* Tab switcher */}
          <div className="flex gap-0 w-fit">
            <button
              onClick={() => setActiveTab('d2c')}
              className={`flex items-center gap-2 px-6 py-3 text-[0.7rem] font-['Lato'] font-bold tracking-[0.12em] uppercase transition-colors ${
                activeTab === 'd2c'
                  ? 'bg-[oklch(0.65_0.12_75)] text-white'
                  : 'bg-[oklch(0.32_0.07_155)] text-white/60 hover:text-white'
              }`}
            >
              <ShoppingBag size={14} />
              D2C Store
            </button>
            <button
              onClick={() => setActiveTab('b2b')}
              className={`flex items-center gap-2 px-6 py-3 text-[0.7rem] font-['Lato'] font-bold tracking-[0.12em] uppercase transition-colors ${
                activeTab === 'b2b'
                  ? 'bg-[oklch(0.65_0.12_75)] text-white'
                  : 'bg-[oklch(0.32_0.07_155)] text-white/60 hover:text-white'
              }`}
            >
              <Building2 size={14} />
              B2B Wholesale
            </button>
          </div>
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'd2c' ? <D2CStore /> : <B2BPortal />}

      <Footer />
    </div>
  );
}
