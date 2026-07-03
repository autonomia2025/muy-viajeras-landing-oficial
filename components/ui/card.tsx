import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-bubblegum/50 bg-white/75 shadow-sm",
        className,
      )}
      {...props}
    />
  );
}
