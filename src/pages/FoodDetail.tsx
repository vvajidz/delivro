import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { menuItems } from '@/data/menuData';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { MenuCard } from '@/components/MenuCard';
import { Footer } from '@/components/Footer';
import { toast } from 'sonner';

const FoodDetail = () => {
  const { id } = useParams();
  const item = menuItems.find(i => i.id === id);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  if (!item) return <div className="min-h-screen pt-20 flex items-center justify-center"><p className="text-muted-foreground">Item not found</p></div>;

  const related = menuItems.filter(i => i.category === item.category && i.id !== item.id).slice(0, 4);

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding">
        <div className="container-narrow">
          <Link to="/menu" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Menu
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, rotateY: -15, x: -50 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              transition={{ duration: 0.8 }}
              className="perspective-1000"
            >
              <div className="preserve-3d glass-card rounded-2xl h-64 sm:h-80 md:h-96 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-col">
              {item.popular && <div className="mb-4"><span className="inline-block bg-primary/10 text-primary text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full">⭐ Popular Choice</span></div>}
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">{item.name}</h1>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-md"><Star className="w-4 h-4 fill-primary text-primary" /><span className="font-bold text-primary">{item.rating}</span></div>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground text-sm font-medium">{item.category}</span>
              </div>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">{item.description}</p>

              <div className="mt-auto">
                <div className="flex flex-wrap items-center gap-6 mb-8">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-primary">${item.price}</span>
                  <div className="flex items-center gap-3 glass-card rounded-xl px-3 py-2">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-1 hover:text-primary transition-colors"><Minus className="w-4 h-4" /></button>
                    <span className="w-8 text-center font-bold text-lg">{qty}</span>
                    <button onClick={() => setQty(q => q + 1)} className="p-1 hover:text-primary transition-colors"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>

                <Button size="lg" className="w-full h-14 text-lg font-bold" onClick={() => { addToCart(item, qty); toast.success(`${qty}x ${item.name} added to cart`); }}>
                  Add to Cart — ${(item.price * qty).toFixed(2)}
                </Button>
              </div>
            </motion.div>
          </div>

          {related.length > 0 && (
            <div className="mt-24">
              <h2 className="font-display text-2xl font-bold mb-8">You Might Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((r, i) => <MenuCard key={r.id} item={r} index={i} />)}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FoodDetail;
