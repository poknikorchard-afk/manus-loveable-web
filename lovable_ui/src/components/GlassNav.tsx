import { motion } from "framer-motion";

const GlassNav = () => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
      className="fixed top-0 left-0 right-0 z-40 glass-nav"
    >
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <span className="font-serif text-xl font-medium text-foreground tracking-tight">
            Durian Global Elite
          </span>
          <span className="text-label ml-2 hidden sm:inline">Est. 2019</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["Orchard", "Cultivars", "Traceability", "Wholesale"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-sans text-foreground/70 hover:text-foreground luxury-transition"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#wholesale"
          className="text-sm font-sans font-medium text-primary hover:text-primary/80 luxury-transition"
        >
          Pro Dashboard →
        </a>
      </div>
    </motion.nav>
  );
};

export default GlassNav;
