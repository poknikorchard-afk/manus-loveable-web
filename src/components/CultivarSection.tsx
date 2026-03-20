import { useState } from "react";
import { motion } from "framer-motion";
import CultivarCard from "./CultivarCard";
import ProductDetailDialog from "./ProductDetailDialog";
import { products, type DurianProduct } from "@/lib/data";
import { toast } from "sonner";

const CultivarSection = () => {
  const [selectedProduct, setSelectedProduct] = useState<DurianProduct | null>(null);

  // Mapping Manus DurianProduct to Lovable UI props
  const featuredProducts = products.slice(0, 3);
  
  const mappedCultivars = featuredProducts.map((p: DurianProduct, i: number) => ({
    name: p.name,
    origin: p.origin,
    image: p.image,
    price: `RM ${p.pricePerKg.toFixed(2)}`,
    isPremium: p.badge === 'Reserve' || p.rating >= 4.8,
    flavorProfile: [
      { axis: "Sweetness", value: p.flavorProfile.sweetness * 20 },
      { axis: "Bitterness", value: p.flavorProfile.bitterness * 20 },
      { axis: "Creaminess", value: p.flavorProfile.creaminess * 20 },
      { axis: "Dryness", value: (p.flavorProfile.dryness || 1) * 20 },
    ],
    onClick: () => setSelectedProduct(p)
  }));

  return (
    <section id="cultivars" className="py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="mb-16"
        >
          <p className="text-label mb-3">Estate Cultivars</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground">
                The Collection
              </h2>
              <p className="mt-4 text-muted-foreground font-sans max-w-lg">
                Each cultivar is estate-grown, hand-selected, and traced from orchard block to delivery.
              </p>
            </div>
            
            {/* Peak Harvest Announcement */}
            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 md:max-w-sm">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-sans font-bold tracking-widest uppercase text-primary">Live Announcement</span>
              </div>
              <p className="font-serif text-xl text-foreground italic">
                "Peak Harvest: <span className="text-primary not-italic font-bold">Black Thorn</span> is 15% creamier this week."
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-sans tracking-wide">
                Limited daily supply from Block A12 — available until Sunday.
              </p>
            </div>
          </div>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {mappedCultivars.map((cultivar: any, i: number) => (
            <CultivarCard key={cultivar.name} {...cultivar} index={i} />
          ))}
        </div>
      </div>

      <ProductDetailDialog
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p) => toast.success(`${p.name} added to cart!`)}
        onBuyNow={(p) => toast.info(`Starting checkout for ${p.name}`)}
      />
    </section>
  );
};

export default CultivarSection;
