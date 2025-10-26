import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'interactive' | 'glass';
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  className,
  ...props
}: CardProps) {
  const baseStyles = 'rounded-xl shadow-lg transition-all duration-200';
  
  const variants = {
    default: 'bg-white dark:bg-gray-800',
    interactive: 'bg-white dark:bg-gray-800 hover:shadow-2xl hover:scale-105 cursor-pointer',
    glass: 'bg-white/10 dark:bg-gray-800/10 backdrop-blur-sm border border-white/20',
  };

  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        baseStyles,
        variants[variant],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}