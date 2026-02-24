import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogOut } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { AuthModal } from './AuthModal';
import { Button } from '@/components/ui/button';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/orders', label: 'Orders' },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin' }] : []),
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-card shadow-lg' : 'bg-transparent'}`}>
        <div className="container-narrow flex items-center justify-between h-16 px-4 sm:px-6">
          <Link to="/" className="font-display text-xl sm:text-2xl font-bold text-primary tracking-wide">DELIVRO</Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === l.to ? 'text-primary' : 'text-foreground/70'}`}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/cart" className="relative p-2 hover:text-primary transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">{itemCount}</span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-1 sm:gap-2">
                <span className="hidden lg:block text-sm text-muted-foreground">{user.name}</span>
                <Button variant="ghost" size="icon" onClick={logout} className="h-9 w-9"><LogOut className="w-4 h-4" /></Button>
              </div>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setAuthOpen(true)} className="text-foreground/70 hover:text-primary h-9 px-2 sm:px-3">
                <User className="w-4 h-4 sm:mr-1" /> <span className="hidden sm:inline">Login</span>
              </Button>
            )}

            <button className="md:hidden p-2 ml-1" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden glass-card border-t border-border/50 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300">
            {links.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className={`block text-base font-medium py-2 ${location.pathname === l.to ? 'text-primary' : 'text-foreground/70'}`}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
};
