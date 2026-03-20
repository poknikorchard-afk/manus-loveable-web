import { useState } from "react";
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
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { submitRFQ, type RFQPayload } from "@/lib/data";

const inventory = [
  { id: "musang-king", cultivar: "Musang King", grade: "A+", stock: 2400, unit: "kg", status: "In Stock", eta: "—", price: "RM 88" },
  { id: "black-thorn", cultivar: "Black Thorn", grade: "A+", stock: 860, unit: "kg", status: "Limited", eta: "—", price: "RM 120" },
  { id: "d24-sultan", cultivar: "D24 Sultan", grade: "A", stock: 5200, unit: "kg", status: "In Stock", eta: "—", price: "RM 55" },
  { id: "red-prawn", cultivar: "Red Prawn", grade: "A", stock: 0, unit: "kg", status: "Pre-Order", eta: "14 days", price: "RM 65" },
  { id: "xo", cultivar: "XO", grade: "A+", stock: 320, unit: "kg", status: "Limited", eta: "—", price: "RM 95" },
];

const statusVariant = (status: string) => {
  if (status === "In Stock") return "default";
  if (status === "Limited") return "secondary";
  return "outline";
};

const WholesaleDashboard = () => {
  const [selectedProduct, setSelectedProduct] = useState<typeof inventory[0] | null>(null);
  const [rfqForm, setRfqForm] = useState<RFQPayload>({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    country: "",
    productId: "",
    quantityKg: 500,
    deliveryDate: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRFQSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await submitRFQ({ ...rfqForm, productId: selectedProduct?.id || "" });
      if (result.success) {
        toast.success("RFQ Submitted Successfully", {
          description: `Reference ID: ${result.referenceId}. Our export team will contact you shortly.`,
        });
        setSelectedProduct(null);
      }
    } catch (error) {
      toast.error("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
                <TableHead className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-sans font-medium py-3 px-6 text-right">Action</TableHead>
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
                  <TableCell className="py-4 px-6 text-right">
                    <Dialog open={selectedProduct?.id === item.id} onOpenChange={(open: boolean) => !open && setSelectedProduct(null)}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-[10px] uppercase tracking-widest h-8"
                          onClick={() => setSelectedProduct(item)}
                        >
                          RFQ
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle className="font-serif text-2xl">Request Quotation</DialogTitle>
                          <DialogDescription className="font-sans text-sm">
                            Submit a wholesale inquiry for {item.cultivar}. Min order 500kg.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleRFQSubmit} className="space-y-4 py-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="company">Company</Label>
                              <Input id="company" required value={rfqForm.companyName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRfqForm({...rfqForm, companyName: e.target.value})} />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" type="email" required value={rfqForm.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRfqForm({...rfqForm, email: e.target.value})} />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="quantity">Quantity (kg)</Label>
                              <Input id="quantity" type="number" min={500} required value={rfqForm.quantityKg} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRfqForm({...rfqForm, quantityKg: parseInt(e.target.value)})} />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="date">Delivery Date</Label>
                              <Input id="date" type="date" required value={rfqForm.deliveryDate} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRfqForm({...rfqForm, deliveryDate: e.target.value})} />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="notes">Notes</Label>
                            <Textarea id="notes" placeholder="Special requirements..." value={rfqForm.notes} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setRfqForm({...rfqForm, notes: e.target.value})} />
                          </div>
                          <DialogFooter>
                            <Button type="submit" className="w-full bg-foreground text-background" disabled={isSubmitting}>
                              {isSubmitting ? "Submitting..." : "Send Request"}
                            </Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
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
