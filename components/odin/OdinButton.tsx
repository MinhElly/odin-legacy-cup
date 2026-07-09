import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type OdinButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "gold";
  className?: string;
};

const variants = {
  primary: "border-odin-orange/60 bg-odin-red text-odin-white shadow-ember hover:bg-odin-blood",
  secondary: "border-odin-line bg-odin-softBlack/80 text-odin-white hover:border-odin-orange/70 hover:text-odin-ember",
  gold: "border-odin-gold/70 bg-odin-gold text-odin-black hover:bg-odin-ember",
};

export function OdinButton({ href, children, variant = "primary", className }: OdinButtonProps) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center border px-5 py-3 font-display text-xl uppercase leading-none transition",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}
