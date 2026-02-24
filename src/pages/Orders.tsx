import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getOrders, saveOrders, Order } from '@/data/menuData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Footer } from '@/components/Footer';
import { toast } from 'sonner';

const statusColors: Record<string, string> = {
  pending: 'bg-primary/20 text-primary',
  preparing: 'bg-accent/20 text-accent',
  ready: 'bg-green-500/20 text-green-400',
  delivered: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/20 text-destructive',
};

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [, setTick] = useState(0);

  useEffect(() => {
    setOrders(getOrders().reverse());
    const interval = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const canCancel = (order: Order) => {
    if (order.status === 'cancelled' || order.status === 'delivered') return false;
    const elapsed = (Date.now() - new Date(order.createdAt).getTime()) / 1000 / 60;
    return elapsed < 10;
  };

  const timeLeft = (order: Order) => {
    const elapsed = (Date.now() - new Date(order.createdAt).getTime()) / 1000;
    const remaining = 600 - elapsed;
    if (remaining <= 0) return null;
    const mins = Math.floor(remaining / 60);
    const secs = Math.floor(remaining % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const cancelOrder = (id: string) => {
    const all = getOrders();
    const updated = all.map(o => o.id === id ? { ...o, status: 'cancelled' as const } : o);
    saveOrders(updated);
    setOrders(updated.reverse());
    toast.success('Order cancelled');
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding">
        <div className="container-narrow max-w-3xl">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl sm:text-4xl font-bold mb-8">
            Your <span className="text-gradient">Orders</span>
          </motion.h1>

          {orders.length === 0 ? (
            <div className="glass-card p-12 text-center"><p className="text-muted-foreground">No orders yet</p></div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, i) => (
                <motion.div key={order.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Order #{order.id.slice(-6)}</p>
                      <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                    <Badge className={statusColors[order.status]}>{order.status}</Badge>
                  </div>
                  <div className="space-y-2 mb-4">
                    {order.items.map(oi => (
                      <div key={oi.item.id} className="flex justify-between text-sm">
                        <span className="flex items-center gap-2"><img src={oi.item.image} alt="" className="w-6 h-6 rounded object-cover inline" /> {oi.item.name} × {oi.quantity}</span>
                        <span className="text-muted-foreground">${(oi.item.price * oi.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <div>
                      <span className="font-bold text-primary">${order.total.toFixed(2)}</span>
                      <span className="text-xs text-muted-foreground ml-3">{order.paymentMethod} • {order.location}</span>
                    </div>
                    {canCancel(order) && (
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground">Cancel in {timeLeft(order)}</span>
                        <Button variant="outline" size="sm" className="text-destructive border-destructive/30 hover:bg-destructive/10" onClick={() => cancelOrder(order.id)}>Cancel</Button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrdersPage;
