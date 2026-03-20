import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const inventory = [
  { cultivar: "Musang King", grade: "A+", stock: 2400, unit: "kg", status: "In Stock", eta: "—", price: "RM 88" },
  { cultivar: "Black Thorn", grade: "A+", stock: 860, unit: "kg", status: "Limited", eta: "—", price: "RM 120" },
  { cultivar: "D24 Sultan", grade: "A", stock: 5200, unit: "kg", status: "In Stock", eta: "—", price: "RM 55" },
  { cultivar: "Red Prawn", grade: "A", stock: 0, unit: "kg", status: "Pre-Order", eta: "14 days", price: "RM 65" },
  { cultivar: "XO", grade: "A+", stock: 320, unit: "kg", status: "Limited", eta: "—", price: "RM 95" },
];

const statusVariant = (status: string) => {
  if (status === "In Stock") return "default";
  if (status === "Limited") return "secondary";
  return "outline";
};

const WholesaleDashboard = () => {
  return (
    <section id="wholesale" className="py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="mb-12"
        >
          <p className="text-label mb-3">Pro Dashboard</p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground">
            Wholesale Inventory
          </h2>
          <p className="mt-4 text-muted-foreground font-sans max-w-lg">
            Real-time stock levels for verified wholesale partners. Contact us to unlock pricing tiers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1], delay: 0.2 }}
          className="glass-card p-0 overflow-hidden"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-b border-foreground/5">
                <TableHead className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-sans font-medium py-3 px-6">Cultivar</TableHead>
                <TableHead className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-sans font-medium py-3 px-4">Grade</TableHead>
                <TableHead className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-sans font-medium py-3 px-4 text-right">Stock</TableHead>
                <TableHead className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-sans font-medium py-3 px-4">Status</TableHead>
                <TableHead className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-sans font-medium py-3 px-4 hidden sm:table-cell">ETA</TableHead>
                <TableHead className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-sans font-medium py-3 px-6 text-right">Price/kg</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventory.map((item) => (
                <TableRow key={item.cultivar} className="border-b border-foreground/5 hover:bg-foreground/[0.02] luxury-transition">
                  <TableCell className="font-serif font-medium text-foreground py-4 px-6">{item.cultivar}</TableCell>
                  <TableCell className="font-sans text-sm text-muted-foreground py-4 px-4">{item.grade}</TableCell>
                  <TableCell className="font-sans text-sm text-foreground tabular py-4 px-4 text-right">
                    {item.stock > 0 ? `${item.stock.toLocaleString()} ${item.unit}` : "—"}
                  </TableCell>
                  <TableCell className="py-4 px-4">
                    <Badge
                      variant={statusVariant(item.status)}
                      className="font-sans text-[10px] uppercase tracking-widest rounded-full px-3 py-0.5"
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-sans text-sm text-muted-foreground tabular py-4 px-4 hidden sm:table-cell">{item.eta}</TableCell>
                  <TableCell className="font-sans text-sm font-medium text-foreground tabular py-4 px-6 text-right">{item.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </motion.div>
      </div>
    </section>
  );
};

export default WholesaleDashboard;
