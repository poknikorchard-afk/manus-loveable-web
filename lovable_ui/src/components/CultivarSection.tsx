import { motion } from "framer-motion";
import CultivarCard from "./CultivarCard";
import durianMusang from "@/assets/durian-musang.jpg";
import durianBlackthorn from "@/assets/durian-blackthorn.jpg";
import durianD24 from "@/assets/durian-d24.jpg";

const cultivars = [
  {
    name: "Musang King",
    origin: "Block A12 · Raub, Pahang",
    image: durianMusang,
    price: "RM 88",
    flavorProfile: [
      { axis: "Bitterness", value: 85 },
      { axis: "Sweetness", value: 75 },
      { axis: "Creaminess", value: 95 },
      { axis: "Aroma", value: 90 },
    ],
  },
  {
    name: "Black Thorn",
    origin: "Block C7 · Penang",
    image: durianBlackthorn,
    price: "RM 120",
    flavorProfile: [
      { axis: "Bitterness", value: 40 },
      { axis: "Sweetness", value: 90 },
      { axis: "Creaminess", value: 85 },
      { axis: "Aroma", value: 70 },
    ],
  },
  {
    name: "D24 Sultan",
    origin: "Block B3 · Johor",
    image: durianD24,
    price: "RM 55",
    flavorProfile: [
      { axis: "Bitterness", value: 60 },
      { axis: "Sweetness", value: 80 },
      { axis: "Creaminess", value: 70 },
      { axis: "Aroma", value: 85 },
    ],
  },
];

const CultivarSection = () => {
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
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground">
            The Collection
          </h2>
          <p className="mt-4 text-muted-foreground font-sans max-w-lg">
            Each cultivar is estate-grown, hand-selected, and traced from orchard block to delivery.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {cultivars.map((cultivar, i) => (
            <CultivarCard key={cultivar.name} {...cultivar} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CultivarSection;
