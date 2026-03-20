import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Zap, CheckCircle2, MapPin, User, Calendar, ShieldCheck } from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { Button } from "./ui/button";
import GoldenSeal from "./GoldenSeal";
import { type DurianProduct } from "@/lib/data";

interface ProductDetailDialogProps {
  product: DurianProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: DurianProduct | any) => void;
  onBuyNow: (product: DurianProduct | any) => void;
}

const ProductDetailDialog = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
}: ProductDetailDialogProps) => {
  if (!product) return null;

  const flavorData = [
    { axis: "Sweetness", value: (product.flavorProfile?.sweetness || 0) * 20 },
    { axis: "Bitterness", value: (product.flavorProfile?.bitterness || 0) * 20 },
    { axis: "Creaminess", value: (product.flavorProfile?.creaminess || 0) * 20 },
    { axis: "Dryness", value: (product.flavorProfile?.dryness || 1) * 20 },
  ];

  const isPremium = product.badge === 'Reserve' || product.rating >= 4.8;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm cursor-zoom-out"
          />

          {/* Dialog Container */}
          <motion.div
            key="dialog"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl h-full max-h-[90vh] bg-background shadow-2xl rounded-[12px] border border-border z-10 overflow-hidden"
          >
            <div className="h-full flex flex-col md:flex-row overflow-hidden">
              {/* Close Button */}
              <button
                onClick={(e) => { e.stopPropagation(); onClose(); }}
                className="absolute top-4 right-4 p-2 hover:bg-secondary/10 rounded-full luxury-transition z-50 text-foreground"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Product Image & Seal - Fixed Side */}
              <div className="relative w-full md:w-1/2 h-48 sm:h-64 md:h-full bg-secondary/5 shrink-0 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {isPremium && (
                  <GoldenSeal className="absolute top-6 left-6 w-24 h-24" />
                )}
              </div>

              {/* Product Content - Scrollable Side */}
              <div className="p-8 md:p-12 w-full md:w-1/2 flex flex-col overflow-y-auto max-h-[calc(90vh-12rem)] md:max-h-[90vh]">
                <div className="mb-8">
                  <div className="text-label mb-2 flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-primary" />
                    {product.origin}
                  </div>
                  <h2 className="font-serif text-4xl font-medium text-foreground">
                    {product.name}
                  </h2>
                  <p className="text-xl font-sans text-muted-foreground mt-2">
                    RM {(product.pricePerKg || 0).toFixed(2)} / kg
                  </p>
                </div>

                {/* Characteristics */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 border border-border bg-card/50 rounded-lg">
                    <div className="h-10 w-10 flex items-center justify-center bg-primary/10 rounded-full shrink-0">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Certified Estate Logic</h4>
                      <p className="text-xs font-sans mt-0.5">Harvest Team: Team Emas (Leader: Razif Ahmad)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 border border-border bg-card/50 rounded-lg">
                    <div className="h-10 w-10 flex items-center justify-center bg-primary/10 rounded-full shrink-0">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-muted-foreground">Premium Harvest Window</h4>
                      <p className="text-xs font-sans mt-0.5">Current Batch: GT2025-AX12</p>
                    </div>
                  </div>
                </div>

                {/* Flavor Profile */}
                <div className="mt-8">
                  <h3 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-foreground mb-4">Precision Flavor Analytics</h3>
                  <div className="h-48 md:h-64 border border-border/50 bg-secondary/5 rounded-xl p-4 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={flavorData} cx="50%" cy="50%" outerRadius="80%">
                        <PolarGrid stroke="#e5e7eb" />
                        <PolarAngleAxis
                          dataKey="axis"
                          tick={{ fontSize: 10, fill: "#6b7280", fontFamily: "system-ui" }}
                        />
                        <Radar
                          dataKey="value"
                          stroke="hsl(40 48% 56%)"
                          fill="hsl(40 48% 56%)"
                          fillOpacity={0.3}
                          strokeWidth={2}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-12 flex flex-col sm:flex-row gap-4 mb-2">
                  <Button
                    variant="outline"
                    className="flex-1 h-12 font-sans text-[10px] uppercase tracking-[0.2em]"
                    onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    variant="default"
                    className="flex-1 h-12 font-sans text-[10px] uppercase tracking-[0.2em] bg-foreground text-background hover:bg-foreground/90"
                    onClick={(e) => { e.stopPropagation(); onBuyNow(product); }}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Buy Now
                  </Button>
                </div>

                <p className="mt-8 text-center text-[10px] text-muted-foreground font-sans uppercase tracking-[0.25em] flex items-center justify-center gap-2 pb-4">
                  <ShieldCheck className="w-3 h-3 text-primary" />
                  Golden Thorn Estate Certified
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailDialog;
