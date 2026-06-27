import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-cream-muted bg-white p-6 ${hover ? "transition-shadow duration-200 hover:shadow-lg" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
