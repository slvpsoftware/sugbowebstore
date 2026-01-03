import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white rounded-card p-4 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
