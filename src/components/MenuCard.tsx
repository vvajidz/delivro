import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MenuItem } from '@/data/menuData';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface MenuCardProps { item: MenuItem; index?: number; }

export const MenuCard = ({ item, index = 0 }: MenuCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const { addToCart } = useCart();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientY - rect.top) / rect.height - 0.5;
    const y = -(e.clientX - rect.left) / rect.width + 0.5;
    setRotate({ x: x * 15, y: y * 15 });
  };

  const handleMouseLeave = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
      className="perspective-1000"
    >
      <div
        className="preserve-3d glass-card overflow-hidden group cursor-pointer transition-shadow duration-300 hover:shadow-lg"
        style={{ transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`, transition: 'transform 0.15s ease-out' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Link to={`/menu/${item.id}`}>
          <div className="h-48 relative overflow-hidden">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            {item.popular && (
              <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">Popular</span>
            )}
          </div>
          <div className="p-5">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-display text-lg font-semibold leading-tight">{item.name}</h3>
              <span className="text-primary font-bold text-lg ml-2">${item.price}</span>
            </div>
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{item.description}</p>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="text-sm font-medium">{item.rating}</span>
            </div>
          </div>
        </Link>
        <div className="px-5 pb-5">
          <Button
            size="sm"
            className="w-full"
            onClick={(e) => { e.preventDefault(); addToCart(item); toast.success(`${item.name} added to cart`); }}
          >
            <Plus className="w-4 h-4 mr-1" /> Add to Cart
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
