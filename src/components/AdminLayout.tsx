import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, UtensilsCrossed, Users, ArrowLeft } from 'lucide-react';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/menu', label: 'Menu', icon: UtensilsCrossed },
  { to: '/admin/users', label: 'Users', icon: Users },
];

export const AdminLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen pt-16 flex">
      <aside className="w-64 hidden lg:block border-r border-border/50 p-6 space-y-2 fixed top-16 bottom-0 bg-background">
        <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to site
        </Link>
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              (l.to === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(l.to)) 
                ? 'bg-primary/10 text-primary' 
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <l.icon className="w-4 h-4" /> {l.label}
          </Link>
        ))}
      </aside>
      <div className="lg:ml-64 flex-1 p-6 sm:p-8">{children}</div>

      {/* Mobile nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 glass-card border-t border-border/50 flex justify-around py-3 z-40">
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`flex flex-col items-center gap-1 text-xs ${
              (l.to === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(l.to))
                ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            <l.icon className="w-5 h-5" /> {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
};
