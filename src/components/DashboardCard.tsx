import React, { type ReactNode } from "react";
import { motion } from "framer-motion";

interface DashboardCardProps {
  title: string;
  badge?: string;
  children: ReactNode;
  className?: string;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  badge,
  children,
  className = "",
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col justify-between rounded-3xl border border-border bg-card/80 backdrop-blur-xl p-5 shadow-2xl transition-all duration-300 hover:border-primary/30 sm:p-8 group ${className}`}
    >
      <div>
        <header className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
          <h2 className="text-base font-black uppercase tracking-tight text-foreground sm:text-lg italic">
            {title}
          </h2>
          {badge && (
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20 shadow-[0_0_15px_-5px_var(--color-primary)]">
              {badge}
            </span>
          )}
        </header>
        <div className="w-full">{children}</div>
      </div>
    </motion.section>
  );
};

export default DashboardCard;
