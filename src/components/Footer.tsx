import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="border-t border-border/50 section-padding py-12">
    <div className="container-narrow flex flex-col sm:flex-row items-center justify-between gap-6">
      <Link to="/" className="font-display text-xl font-bold text-primary">DELIVRO</Link>
      <div className="flex gap-6 text-sm text-muted-foreground">
        <Link to="/menu" className="hover:text-primary transition-colors">Menu</Link>
        <Link to="/orders" className="hover:text-primary transition-colors">Orders</Link>
        <Link to="/admin" className="hover:text-primary transition-colors">Admin</Link>
      </div>
      <p className="text-xs text-muted-foreground">© 2026 Delivro. All rights reserved.</p>
    </div>
  </footer>
);
