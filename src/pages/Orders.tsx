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
                <motion.div key={order.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="text-sm font-semibold">Order #{order.id.slice(-6)}</p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                    <Badge className={`${statusColors[order.status]} capitalize h-6 text-[10px]`}>{order.status}</Badge>
                  </div>

                  <div className="space-y-3 mb-6">
                    {order.items.map(oi => (
                      <div key={oi.item.id} className="flex justify-between items-center text-sm">
                        <span className="flex items-center gap-3">
                          <img src={oi.item.image} alt="" className="w-8 h-8 rounded-md object-cover" />
                          <span className="line-clamp-1">{oi.item.name} <span className="text-muted-foreground ml-1">×{oi.quantity}</span></span>
                        </span>
                        <span className="text-muted-foreground font-medium">${(oi.item.price * oi.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-border pt-4 gap-4">
                    <div className="flex flex-col">
                      <span className="font-display text-xl font-bold text-primary">${order.total.toFixed(2)}</span>
                      <span className="text-[10px] sm:text-xs text-muted-foreground line-clamp-1">{order.paymentMethod.toUpperCase()} • {order.location}</span>
                    </div>
                    {canCancel(order) && (
                      <div className="flex items-center justify-between sm:justify-end gap-3 bg-destructive/5 rounded-lg px-3 py-2 sm:p-0 sm:bg-transparent">
                        <span className="text-[10px] sm:text-xs text-muted-foreground">Cancel in {timeLeft(order)}</span>
                        <Button variant="outline" size="sm" className="h-8 text-[11px] text-destructive border-destructive/30 hover:bg-destructive/10" onClick={() => cancelOrder(order.id)}>Cancel Order</Button>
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
