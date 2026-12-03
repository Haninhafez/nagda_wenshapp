import React from 'react';
import { motion } from 'framer-motion';

interface ResultPanelProps {
  icon: React.ReactNode;
  tone: 'success' | 'neutral' | 'error';
  title: string;
  body: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
}

const TONE = {
  success: 'bg-success-light text-success',
  error: 'bg-error-light text-error',
  neutral: 'bg-surface text-text-secondary shadow-card'
};

/** Centered outcome state (icon, title, body) with an optional bottom action. */
export function ResultPanel({ icon, tone, title, body, children, action }: ResultPanelProps) {
  return (
    <div className="flex flex-1 flex-col">
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="flex flex-1 flex-col items-center justify-center text-center">
        
        <div className={`flex h-24 w-24 items-center justify-center rounded-full [&>svg]:h-10 [&>svg]:w-10 ${TONE[tone]}`} aria-hidden>
          {icon}
        </div>
        <h2 className="mt-6 text-2xl font-bold text-text">{title}</h2>
        <p className="mt-2 max-w-[290px] text-sm leading-relaxed text-text-secondary">{body}</p>
        {children}
      </motion.div>
      {action}
    </div>);

}