import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-restaurant.jpg';

export const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, -5]);

  return (
    <div ref={ref} className="relative h-screen overflow-hidden">
      {/* Background */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale }}>
        <img src={heroImage} alt="Fine dining" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, hsl(20, 10%, 7% / 0.4), hsl(20, 10%, 7% / 0.85))' }} />
      </motion.div>

      {/* Content */}
      <motion.div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 perspective-1000" style={{ y: textY, opacity }}>
        <motion.div style={{ rotateX }} className="preserve-3d">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-6"
          >
            Fine Dining Experience
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-[1.1]"
          >
            Taste the<br /><span className="text-gradient">Extraordinary</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-foreground/60 text-base sm:text-lg lg:text-xl max-w-lg mx-auto mb-8 sm:mb-10"
          >
            Where culinary artistry meets unforgettable moments
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
          >
            <Button asChild size="lg" className="text-base px-8 h-12 sm:h-14">
              <Link to="/menu">Explore Menu</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-8 h-12 sm:h-14 border-foreground/20 hover:bg-foreground/5">
              <Link to="/menu">Reserve Table</Link>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{ opacity }}
      >
        <ChevronDown className="w-6 h-6 text-foreground/40" />
      </motion.div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-1/4 left-[10%] text-5xl opacity-20 pointer-events-none"
        animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
      >🍷</motion.div>
      <motion.div
        className="absolute top-1/3 right-[10%] text-4xl opacity-15 pointer-events-none"
        animate={{ y: [0, -20, 0], rotate: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }}
      >🌿</motion.div>
    </div>
  );
};
