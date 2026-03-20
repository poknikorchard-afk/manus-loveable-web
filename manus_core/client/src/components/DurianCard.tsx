/*
 * GOLDEN THORN — DurianCard Component
 * Design: Tropical Luxury Editorial
 * Reusable product card for D2C and featured sections
 */

import { ShoppingCart, Star } from 'lucide-react';
import { toast } from 'sonner';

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

interface DurianCardProps {
  product: DurianProduct;
  variant?: 'default' | 'compact' | 'featured';
}

export default function DurianCard({ product, variant = 'default' }: DurianCardProps) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.success(`${product.name} added to cart`, {
      description: `RM ${product.pricePerKg.toFixed(2)}/kg · Min. ${product.minWeight}kg`,
    });
  };

  const FlavorBar = ({ label, value }: { label: string; value: number }) => (
    <div className="flex items-center gap-2">
      <span className="text-[0.6rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-[oklch(0.52_0.02_65)] w-16 shrink-0">{label}</span>
      <div className="flex-1 h-1 bg-[oklch(0.88_0.02_90)] rounded-full overflow-hidden">
        <div
          className="h-full bg-[oklch(0.65_0.12_75)] rounded-full transition-all duration-700"
          style={{ width: `${(value / 5) * 100}%` }}
        />
      </div>
    </div>
  );

  if (variant === 'compact') {
    return (
      <div className="gt-card group cursor-pointer overflow-hidden">
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <div className="absolute top-3 left-3 bg-[oklch(0.65_0.12_75)] text-white text-[0.6rem] font-['Lato'] font-bold tracking-[0.1em] uppercase px-2 py-1">
              {product.badge}
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white text-xs font-['Lato'] font-bold tracking-[0.15em] uppercase">Out of Season</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="gt-section-label mb-1">{product.cultivar}</div>
          <h3 className="font-['Playfair_Display'] font-bold text-base text-[oklch(0.22_0.06_155)] mb-2">{product.name}</h3>
          <div className="flex items-center justify-between">
            <span className="font-['Playfair_Display'] font-bold text-lg text-[oklch(0.22_0.06_155)]">
              RM {product.pricePerKg.toFixed(2)}
              <span className="text-xs font-['Lato'] font-light text-[oklch(0.52_0.02_65)] ml-1">/kg</span>
            </span>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="p-2 bg-[oklch(0.22_0.06_155)] text-white hover:bg-[oklch(0.32_0.07_155)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gt-card group cursor-pointer overflow-hidden">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.badge && (
          <div className="absolute top-4 left-4 bg-[oklch(0.65_0.12_75)] text-white text-[0.6rem] font-['Lato'] font-bold tracking-[0.12em] uppercase px-3 py-1.5">
            {product.badge}
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white text-xs font-['Lato'] font-bold tracking-[0.2em] uppercase">Out of Season</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-4 text-[0.6rem] font-['Lato'] font-bold tracking-[0.1em] uppercase text-white/80">
          {product.origin}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="gt-section-label mb-1">{product.cultivar}</div>
        <h3 className="font-['Playfair_Display'] font-bold text-xl text-[oklch(0.22_0.06_155)] mb-2">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={10}
                className={i < Math.floor(product.rating) ? 'fill-[oklch(0.65_0.12_75)] text-[oklch(0.65_0.12_75)]' : 'text-[oklch(0.88_0.02_90)]'}
              />
            ))}
          </div>
          <span className="text-[0.65rem] font-['Lato'] text-[oklch(0.52_0.02_65)]">
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>

        <p className="text-sm font-['Lato'] font-light text-[oklch(0.38_0.015_65)] leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Flavor Profile */}
        <div className="space-y-1.5 mb-4 p-3 bg-[oklch(0.98_0.01_90)]">
          <div className="gt-section-label mb-2">Flavor Profile</div>
          <FlavorBar label="Sweet" value={product.flavorProfile.sweetness} />
          <FlavorBar label="Bitter" value={product.flavorProfile.bitterness} />
          <FlavorBar label="Creamy" value={product.flavorProfile.creaminess} />
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <div className="font-['Playfair_Display'] font-bold text-2xl text-[oklch(0.22_0.06_155)]">
              RM {product.pricePerKg.toFixed(2)}
            </div>
            <div className="text-[0.65rem] font-['Lato'] text-[oklch(0.52_0.02_65)]">
              per kg · {product.minWeight}–{product.maxWeight}kg avg
            </div>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex items-center gap-2 bg-[oklch(0.22_0.06_155)] text-white text-[0.65rem] font-['Lato'] font-bold tracking-[0.12em] uppercase px-4 py-2.5 hover:bg-[oklch(0.32_0.07_155)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={13} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
