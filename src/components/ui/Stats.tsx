import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface StatProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

function StatItem({ value, label, icon }: StatProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const target = parseInt(value.replace('+', ''));
      let current = 0;
      const increment = target / 60;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, 25);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
    >
      <div className="relative inline-block">
        {icon && (
          <motion.div 
            className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-accent-500 to-accent-700 rounded-full flex items-center justify-center"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5, type: 'spring', stiffness: 200 }}
          >
            {icon}
          </motion.div>
        )}
        <motion.div
          className="text-5xl md:text-6xl font-bold gradient-text-primary"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6, type: 'spring', stiffness: 200 }}
        >
          {count}
          <motion.span 
            className="text-primary-500 dark:text-primary-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            {value.includes('+') && '+'}
          </motion.span>
        </motion.div>
      </div>
      <motion.p 
        className="mt-3 text-base font-medium text-gray-600 dark:text-gray-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        {label}
      </motion.p>
    </motion.div>
  );
}

interface StatsProps {
  stats: { value: string; label: string; icon?: React.ReactNode }[];
}

export default function Stats({ stats }: StatsProps) {
  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 py-12 md:py-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
    >
      {stats.map((stat, index) => (
        <StatItem key={index} value={stat.value} label={stat.label} icon={stat.icon} />
      ))}
    </motion.div>
  );
}
