import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Order, saveOrders, getOrders } from '@/data/menuData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Footer } from '@/components/Footer';
import { toast } from 'sonner';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', location: user?.location || '', payment: 'cash' });

  const handleOrder = () => {
    if (!form.name || !form.phone || !form.location) { toast.error('Please fill all delivery details'); return; }
    if (items.length === 0) { toast.error('Cart is empty'); return; }

    const order: Order = {
      id: Date.now().toString(),
      items: items.map(i => ({ item: i.item, quantity: i.quantity })),
      total,
      status: 'pending',
      customerName: form.name,
      phone: form.phone,
      location: form.location,
      paymentMethod: form.payment,
      createdAt: new Date().toISOString(),
    };

    const orders = getOrders();
    orders.push(order);
    saveOrders(orders);
    clearCart();
    toast.success('Order placed successfully!');
    navigate('/orders');
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding">
        <div className="container-narrow max-w-4xl">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl sm:text-4xl font-bold mb-8">
            Your <span className="text-gradient">Cart</span>
          </motion.h1>

          {items.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <p className="text-muted-foreground text-lg mb-4">Your cart is empty</p>
              <Button onClick={() => navigate('/menu')}>Browse Menu</Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3 space-y-4">
                {items.map((ci, i) => (
                  <motion.div key={ci.item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 flex flex-wrap sm:flex-nowrap items-center gap-4">
                    <div className="w-20 h-20 sm:w-16 sm:h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={ci.item.image} alt={ci.item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate text-base sm:text-sm">{ci.item.name}</h3>
                      <p className="text-primary font-bold">${ci.item.price}</p>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-2 bg-muted/50 rounded-lg px-2 py-1">
                      <button onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)} className="p-1 hover:text-primary"><Minus className="w-4 h-4" /></button>
                      <span className="w-6 text-center font-bold text-sm">{ci.quantity}</span>
                      <button onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)} className="p-1 hover:text-primary"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="hidden sm:block font-bold w-16 text-right">${(ci.item.price * ci.quantity).toFixed(2)}</div>
                    <button onClick={() => removeFromCart(ci.item.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </motion.div>
                ))}
              </div>

              <div className="lg:col-span-2">
                <div className="glass-card p-6 space-y-4 sticky top-24">
                  <h2 className="font-display text-xl font-semibold mb-4">Delivery Details</h2>
                  <div><Label>Full Name</Label><Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="bg-muted border-border" /></div>
                  <div><Label>Phone</Label><Input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className="bg-muted border-border" /></div>
                  <div><Label>Delivery Location</Label><Input value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} className="bg-muted border-border" /></div>
                  <div>
                    <Label>Payment Method</Label>
                    <Select value={form.payment} onValueChange={v => setForm(p => ({ ...p, payment: v }))}>
                      <SelectTrigger className="bg-muted border-border"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash on Delivery</SelectItem>
                        <SelectItem value="card">Credit Card</SelectItem>
                        <SelectItem value="upi">UPI</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="border-t border-border pt-4 mt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span><span className="text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <Button className="w-full" size="lg" onClick={handleOrder}>Place Order</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
