import { motion, AnimatePresence } from "framer-motion";
import React from "react";

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={typeof window !== 'undefined' ? window.location.pathname : 'page'}
      initial={{ opacity: 0, scale: 1.08, filter: "blur(16px)", x: 120 }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)", x: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }}
      exit={{ opacity: 0, scale: 0.92, filter: "blur(16px)", x: -120, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }}
      style={{ minHeight: '100vh', willChange: 'opacity, transform, filter' }}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

export const StaggerReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial="hidden"
    animate="show"
    variants={{
      hidden: {},
      show: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
    }}
    style={{ width: '100%' }}
  >
    {React.Children.map(children, (child, i) => (
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 48, scale: 0.96, filter: "blur(12px)" },
          show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
        }}
        style={{ willChange: 'opacity, transform, filter' }}
      >
        {child}
      </motion.div>
    ))}
  </motion.div>
);
