import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function GlassCard({ children, className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] p-6 transition-all duration-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

