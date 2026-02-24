import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/AdminLayout';
import { getOrders, saveOrders, Order } from '@/data/menuData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const statuses = ['pending', 'preparing', 'ready', 'delivered', 'cancelled'] as const;
const statusColors: Record<string, string> = {
  pending: 'bg-primary/20 text-primary',
  preparing: 'bg-accent/20 text-accent',
  ready: 'bg-green-500/20 text-green-400',
  delivered: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/20 text-destructive',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => setOrders(getOrders().reverse()), []);

  const updateStatus = (id: string, status: string) => {
    const all = getOrders();
    const updated = all.map(o => o.id === id ? { ...o, status: status as Order['status'] } : o);
    saveOrders(updated);
    setOrders(updated.reverse());
    toast.success(`Order status updated to ${status}`);
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-3xl font-bold mb-8">Manage Orders</h1>

        {orders.length === 0 ? (
          <div className="glass-card p-12 text-center"><p className="text-muted-foreground">No orders yet</p></div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => (
              <div key={order.id} className="glass-card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold">#{order.id.slice(-6)}</span>
                    <Badge className={statusColors[order.status]}>{order.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{order.items.map(i => `${i.item.name} ×${i.quantity}`).join(', ')}</p>
                  <p className="text-xs text-muted-foreground mt-1">{order.customerName} • {order.location} • {order.paymentMethod}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-primary">${order.total.toFixed(2)}</span>
                  <Select value={order.status} onValueChange={v => updateStatus(order.id, v)}>
                    <SelectTrigger className="w-36 bg-muted border-border"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {statuses.map(s => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </AdminLayout>
  );
};

export default AdminOrders;
