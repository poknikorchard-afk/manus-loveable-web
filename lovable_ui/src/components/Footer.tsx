const Footer = () => (
  <footer className="border-t border-foreground/5 py-16">
    <div className="container">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div>
          <h3 className="font-serif text-lg font-medium text-foreground">Durian Global Elite</h3>
          <p className="text-sm font-sans text-muted-foreground mt-2 max-w-xs">
            1,000-acre estate orchards. Precision agriculture. Global delivery.
          </p>
        </div>
        <div className="flex gap-12">
          <div>
            <p className="text-label mb-3">Estate</p>
            <ul className="space-y-2 text-sm font-sans text-muted-foreground">
              <li>Our Orchards</li>
              <li>Cultivar Guide</li>
              <li>Sustainability</li>
            </ul>
          </div>
          <div>
            <p className="text-label mb-3">Partners</p>
            <ul className="space-y-2 text-sm font-sans text-muted-foreground">
              <li>Wholesale</li>
              <li>Logistics</li>
              <li>API Access</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-foreground/5 text-xs font-sans text-muted-foreground">
        © 2026 Durian Global Elite. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
