import { motion } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { ShoppingCart, Zap } from "lucide-react";
import { toast } from "sonner";
import GoldenSeal from "./GoldenSeal";
import { Button } from "./ui/button";

interface CultivarCardProps {
  name: string;
  origin: string;
  image: string;
  flavorProfile: { axis: string; value: number }[];
  price: string;
  index: number;
  isPremium?: boolean;
  onClick?: () => void;
}

const CultivarCard = ({
  name,
  origin,
  image,
  flavorProfile,
  price,
  index,
  isPremium = false,
  onClick,
}: CultivarCardProps) => {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast.success(`${name} added to cart`, {
      description: `Premium quality ${name} from ${origin} added to your selection.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast.info(`Redirecting to checkout for ${name}...`, {
      description: "Secure payment gateway loading.",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1], delay: index * 0.15 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`glass-card luxury-transition group relative p-6 flex flex-col h-full ${onClick ? 'cursor-pointer' : ''}`}
    >
      {isPremium && (
        <GoldenSeal className="absolute -top-4 -right-4 z-10 w-20 h-20 opacity-80 group-hover:opacity-100 luxury-transition" />
      )}
      <div className="aspect-square rounded-[8px] overflow-hidden mb-4">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover group-hover:scale-105 luxury-transition"
        />
      </div>
      <p className="text-label">{origin}</p>
      <h3 className="font-serif text-2xl font-medium text-foreground mt-1">{name}</h3>
      <p className="text-sm font-sans text-muted-foreground mt-1">From {price}/kg</p>

      <div className="mt-4 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={flavorProfile} cx="50%" cy="50%" outerRadius="70%">
            <PolarGrid stroke="hsl(142 28% 15% / 0.08)" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fontSize: 10, fill: "hsl(142 15% 45%)", fontFamily: "system-ui" }}
            />
            <Radar
              dataKey="value"
              stroke="hsl(40 48% 56%)"
              fill="hsl(40 48% 56%)"
              fillOpacity={0.2}
              strokeWidth={1.5}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 flex gap-3">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 font-sans text-[10px] uppercase tracking-widest h-10"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="w-3.5 h-3.5 mr-2" />
          Add to Cart
        </Button>
        <Button 
          variant="default" 
          size="sm" 
          className="flex-1 font-sans text-[10px] uppercase tracking-widest h-10 bg-foreground text-background hover:bg-foreground/90"
          onClick={handleBuyNow}
        >
          <Zap className="w-3.5 h-3.5 mr-2" />
          Buy Now
        </Button>
      </div>
    </motion.div>
  );
};

export default CultivarCard;
