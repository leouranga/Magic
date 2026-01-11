import * as React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost";
};

export function Button({ variant = "default", className = "", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm transition " +
    "disabled:opacity-50 disabled:cursor-not-allowed";

  const styles =
    variant === "ghost"
      ? "bg-white/5 hover:bg-white/10 border border-white/10"
      : "bg-white/10 hover:bg-white/[0.15] border border-white/[0.15]";

  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
