import React from 'react';
import { motion } from 'framer-motion';

interface FormPanelProps {
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
}

export const FormPanel: React.FC<FormPanelProps> = ({ children, onSubmit }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Shared card surface */}
      <div className="relative cg-card rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 md:p-10 overflow-hidden">
        {/* Soft accent wash */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent-soft)] via-transparent to-transparent pointer-events-none opacity-60" />

        {/* Content */}
        <div className="relative">
          <form onSubmit={onSubmit} className="space-y-6 sm:space-y-8">
            {children}
          </form>
        </div>
      </div>
    </motion.div>
  );
};
