import { useState } from 'react';
import { motion } from 'framer-motion';
import { menuItems, categories } from '@/data/menuData';
import { MenuCard } from '@/components/MenuCard';
import { Footer } from '@/components/Footer';

const MenuPage = () => {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? menuItems : menuItems.filter(i => i.category === active);

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding">
        <div className="container-narrow">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <p className="text-primary tracking-[0.2em] uppercase text-sm font-medium mb-3">Our Menu</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold">Culinary <span className="text-gradient">Delights</span></h1>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat ? 'bg-primary text-primary-foreground' : 'glass-card text-muted-foreground hover:text-foreground'
                }`}
              >{cat}</button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, i) => <MenuCard key={item.id} item={item} index={i} />)}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MenuPage;
