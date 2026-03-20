/*
 * GOLDEN THORN — Shared Data & Supabase API Stubs
 * All placeholder data is realistic "Golden Thorn" content.
 * Supabase endpoints are structured for easy connection.
 *
 * To connect to Supabase:
 * 1. Install: pnpm add @supabase/supabase-js
 * 2. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env
 * 3. Replace placeholder functions with actual Supabase queries
 */


// ─── Supabase Config Stub ───────────────────────────────────────────────────
// import { createClient } from '@supabase/supabase-js';
// export const supabase = createClient(
//   import.meta.env.VITE_SUPABASE_URL,
//   import.meta.env.VITE_SUPABASE_ANON_KEY
// );

export interface DurianProduct {
  id: string;
  name: string;
  cultivar: string;
  image: string;
  pricePerKg: number;
  minWeight: number;
  maxWeight: number;
  rating: number;
  reviews: number;
  badge?: string;
  flavorProfile: {
    sweetness: number;   // 1-5
    bitterness: number;  // 1-5
    creaminess: number;  // 1-5
    dryness: number;     // 1-5
  };
  description: string;
  inStock: boolean;
  origin: string;
}

// ─── Product Data ────────────────────────────────────────────────────────────
export const products: DurianProduct[] = [
  {
    id: 'musang-king-d197',
    name: 'Musang King',
    cultivar: 'D197 · Premium Grade A',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/musang-king-DS4KN78Moryg9y4VivQXus.webp',
    pricePerKg: 89.00,
    minWeight: 2.5,
    maxWeight: 4.5,
    rating: 4.9,
    reviews: 1284,
    badge: 'Best Seller',
    flavorProfile: { sweetness: 5, bitterness: 2, creaminess: 5, dryness: 1 },
    description: 'The undisputed king of durians. Rich, custard-like flesh with a deep golden hue, delivering an intensely sweet and complex flavour profile with subtle bitter notes.',
    inStock: true,
    origin: 'Block A-7, Raub Pahang',
  },
  {
    id: 'black-thorn-d200',
    name: 'Black Thorn',
    cultivar: 'D200 · Reserve Collection',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/black-thorn-mpbuafszGEFqaudVNbknqo.webp',
    pricePerKg: 128.00,
    minWeight: 1.8,
    maxWeight: 3.2,
    rating: 4.8,
    reviews: 632,
    badge: 'Reserve',
    flavorProfile: { sweetness: 4, bitterness: 4, creaminess: 4, dryness: 2 },
    description: 'The connoisseur\'s choice. Pale ivory flesh with a distinctive bittersweet complexity and lingering aftertaste. Rare, seasonal, and fiercely sought after.',
    inStock: true,
    origin: 'Block C-3, Raub Pahang',
  },
  {
    id: 'red-prawn-d175',
    name: 'Red Prawn',
    cultivar: 'D175 · Signature Grade',
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&q=80',
    pricePerKg: 65.00,
    minWeight: 2.0,
    maxWeight: 4.0,
    rating: 4.7,
    reviews: 891,
    badge: 'Popular',
    flavorProfile: { sweetness: 4, bitterness: 3, creaminess: 3, dryness: 2 },
    description: 'Named for its distinctive reddish-orange flesh. A balanced durian with moderate sweetness and a satisfying creamy texture, beloved by first-timers and veterans alike.',
    inStock: true,
    origin: 'Block B-12, Raub Pahang',
  },
  {
    id: 'xo-durian',
    name: 'XO Durian',
    cultivar: 'Heritage Variety · Aged Ferment',
    image: 'https://images.unsplash.com/photo-1571680322279-a226e6a4cc2a?w=800&q=80',
    pricePerKg: 45.00,
    minWeight: 3.0,
    maxWeight: 5.0,
    rating: 4.5,
    reviews: 445,
    flavorProfile: { sweetness: 2, bitterness: 5, creaminess: 3, dryness: 3 },
    description: 'The bold choice for the adventurous palate. Intensely bitter with fermented notes reminiscent of aged spirits — the XO is an acquired taste that rewards the initiated.',
    inStock: true,
    origin: 'Block D-2, Raub Pahang',
  },
  {
    id: 'frozen-pulp-mk',
    name: 'Frozen Musang King Pulp',
    cultivar: 'D197 · Nitrogen Frozen',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663453895864/ZiEwHnknS5aaDNW2CQN8S4/cold-chain-Si4K73JVSieDa7mh2iiR9a.webp',
    pricePerKg: 72.00,
    minWeight: 1.0,
    maxWeight: 5.0,
    rating: 4.8,
    reviews: 2103,
    badge: 'Export Ready',
    flavorProfile: { sweetness: 5, bitterness: 2, creaminess: 5, dryness: 1 },
    description: 'Harvested at peak ripeness and nitrogen-frozen within 4 hours. Sealed in food-grade vacuum packs. Ships globally at -18°C. Indistinguishable from fresh.',
    inStock: true,
    origin: 'Golden Thorn Processing Centre',
  },
  {
    id: 'gift-box-premium',
    name: 'Heritage Gift Box',
    cultivar: 'Mixed Cultivar · Gift Edition',
    image: 'https://images.unsplash.com/photo-1549007953-2f2dc0b24019?w=800&q=80',
    pricePerKg: 155.00,
    minWeight: 2.0,
    maxWeight: 2.0,
    rating: 4.9,
    reviews: 387,
    badge: 'Gift',
    flavorProfile: { sweetness: 4, bitterness: 3, creaminess: 4, dryness: 2 },
    description: 'A curated selection of our finest cultivars presented in a hand-crafted wooden box. Includes Musang King, Black Thorn, and Red Prawn portions. Perfect for gifting.',
    inStock: true,
    origin: 'Golden Thorn Estate',
  },
];

// ─── Supabase API Stubs ───────────────────────────────────────────────────────

// GET /products
export async function fetchProducts(): Promise<DurianProduct[]> {
  // TODO: Replace with Supabase query
  // const { data, error } = await supabase.from('products').select('*').eq('active', true);
  // if (error) throw error;
  // return data;
  return Promise.resolve(products);
}

// GET /products/:id
export async function fetchProductById(id: string): Promise<DurianProduct | null> {
  // TODO: Replace with Supabase query
  // const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
  return Promise.resolve(products.find((p) => p.id === id) ?? null);
}

// POST /rfq — B2B Request for Quotation
export interface RFQPayload {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  productId: string;
  quantityKg: number;
  deliveryDate: string;
  notes?: string;
}

export async function submitRFQ(payload: RFQPayload): Promise<{ success: boolean; referenceId: string }> {
  // TODO: Replace with Supabase insert
  // const { data, error } = await supabase.from('rfq_requests').insert([payload]).select().single();
  console.log('RFQ submitted:', payload);
  return Promise.resolve({
    success: true,
    referenceId: `GT-RFQ-${Date.now().toString(36).toUpperCase()}`,
  });
}

// POST /batch-track — Traceability lookup
export interface BatchInfo {
  batchCode: string;
  cultivar: string;
  harvestDate: string;
  orchardBlock: string;
  harvestTeam: string;
  processingDate: string;
  frozenAt: string;
  certifications: string[];
  qualityScore: number;
}

export async function lookupBatch(code: string): Promise<BatchInfo | null> {
  // TODO: Replace with Supabase query
  // const { data } = await supabase.from('batches').select('*').eq('batch_code', code).single();
  if (!code || code.length < 4) return null;
  return Promise.resolve({
    batchCode: code.toUpperCase(),
    cultivar: 'Musang King (D197)',
    harvestDate: '2025-08-14',
    orchardBlock: 'Block A-7, Row 23',
    harvestTeam: 'Team Emas — Supervisor: Ahmad Razif',
    processingDate: '2025-08-14',
    frozenAt: '2025-08-14T16:30:00+08:00',
    certifications: ['MyGAP', 'GlobalGAP', 'Halal JAKIM'],
    qualityScore: 96,
  });
}

// ─── Stats Data ───────────────────────────────────────────────────────────────
export const siteStats = [
  { label: 'Acres', value: 1000, suffix: '+', description: 'of certified durian orchard' },
  { label: 'Trees', value: 40000, suffix: '+', description: 'mature durian trees' },
  { label: 'Cultivars', value: 12, suffix: '', description: 'premium varieties grown' },
  { label: 'Markets', value: 10, suffix: '+', description: 'countries served globally' },
];

// ─── Orchard Blocks ──────────────────────────────────────────────────────────
export const orchardBlocks = [
  { id: 'A', name: 'Block Alpha', acres: 280, cultivar: 'Musang King', trees: 11200, iotSensors: 48 },
  { id: 'B', name: 'Block Beta', acres: 220, cultivar: 'Red Prawn', trees: 8800, iotSensors: 36 },
  { id: 'C', name: 'Block Gamma', acres: 180, cultivar: 'Black Thorn', trees: 7200, iotSensors: 32 },
  { id: 'D', name: 'Block Delta', acres: 160, cultivar: 'XO & Heritage', trees: 6400, iotSensors: 28 },
  { id: 'E', name: 'Block Epsilon', acres: 160, cultivar: 'Mixed Cultivars', trees: 6400, iotSensors: 28 },
];
