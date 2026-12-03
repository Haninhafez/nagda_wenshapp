import React from 'react';
import { motion } from 'framer-motion';
import { TruckIcon } from 'lucide-react';

export function RadarPulse() {
  return (
    <div dir="ltr" className="relative flex h-48 w-48 items-center justify-center" aria-hidden>
      <div className="absolute inset-0 rounded-full border border-border" />
      <div className="absolute inset-8 rounded-full border border-border" />
      {[0, 1, 2].map((i) =>
      <motion.span
        key={i}
        className="absolute h-24 w-24 rounded-full bg-accent"
        initial={{ scale: 0.6, opacity: 0.35 }}
        animate={{ scale: 2, opacity: 0 }}
        transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: 'easeOut' }} />

      )}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
        
        <span className="absolute start-1/2 top-0 h-1/2 w-0.5 origin-bottom rounded-full bg-accent opacity-60" />
      </motion.div>
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-accent shadow-card">
        <TruckIcon className="h-9 w-9 text-on-accent" />
      </div>
    </div>);

}