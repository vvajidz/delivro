import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedSection } from '@/components/FeaturedSection';
import { Footer } from '@/components/Footer';
import { Utensils, Clock, Award } from 'lucide-react';

const features = [
  { icon: Utensils, title: 'Crafted With Passion', desc: 'Every dish is a masterpiece created by our world-class chefs' },
  { icon: Clock, title: 'Fast Delivery', desc: 'Hot meals delivered to your doorstep in 30 minutes or less' },
  { icon: Award, title: 'Award Winning', desc: 'Recognized by top food critics and Michelin inspectors' },
];

const Index = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Features */}
      <section className="section-padding relative">
        <div className="container-narrow grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="glass-card p-8 text-center perspective-1000"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <f.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <FeaturedSection />

      {/* CTA */}
      <section ref={ref} className="section-padding relative overflow-hidden">
        <motion.div style={{ y }} className="container-narrow text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="font-display text-4xl sm:text-6xl font-bold mb-6"
          >
            Ready to <span className="text-gradient">Indulge</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-muted-foreground text-lg max-w-md mx-auto"
          >
            Order now and experience flavors that tell a story
          </motion.p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
