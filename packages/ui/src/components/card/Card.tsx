import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  children: ReactNode;
}

export function Card({
  title,
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div className={`fintech-card ${className}`} {...props}>
      {title && <h3 className="fintech-card-title">{title}</h3>}
      <div className="fintech-card-content">{children}</div>
    </div>
  );
}
