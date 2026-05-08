
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronDown } from 'lucide-react';

interface CategoryGroupProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const CategoryGroup: React.FC<CategoryGroupProps> = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-2 mb-2 group"
      >
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-zen-accent)] group-hover:text-[var(--color-zen-ink-light)] dark:group-hover:text-[var(--color-zen-ink-dark)] transition-colors">
          {title}
        </span>
        <div className="text-[var(--color-zen-accent)]">
          {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            style={{ overflow: 'hidden' }}
            onAnimationComplete={(definition) => {
              // @ts-ignore - definition can be a variant label or target object
              if (definition?.height === 'auto') {
                const el = document.getElementById(`category-${title}`);
                if (el) el.style.overflow = 'visible';
              }
            }}
          >
            <div id={`category-${title}`} className="space-y-4 px-6 pb-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
