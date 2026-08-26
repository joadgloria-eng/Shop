import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function IconButton({ children, className = "", ...rest }: IconButtonProps) {
  return (
    <button
      className={`flex h-9 w-9 items-center justify-center rounded-lg text-ink transition-colors hover:bg-charcoal ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
