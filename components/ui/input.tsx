import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 rounded-full border border-bubblegum bg-white px-4 text-sm text-ink outline-none transition focus:border-ruby-petals focus:ring-2 focus:ring-pink-mist",
        className,
      )}
      {...props}
    />
  );
}
