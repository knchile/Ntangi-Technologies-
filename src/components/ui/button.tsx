import Link from "next/link";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-[0.9375rem] font-semibold leading-none transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-green-600 text-white hover:bg-green-700 active:bg-green-800",
  dark: "bg-ink-900 text-white hover:bg-ink-800 active:bg-ink-700",
  outline: "border border-ink-300 text-ink-900 hover:border-ink-900 hover:bg-ink-50",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white/10",
  ghost: "text-ink-900 hover:bg-ink-100",
  gold: "bg-gold-500 text-ink-900 hover:bg-gold-600",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5",
  lg: "h-13 px-7 text-base",
};

type ButtonOwnProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

type ButtonAsButton = ButtonOwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonOwnProps> & { href?: undefined };

type ButtonAsLink = ButtonOwnProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof ButtonOwnProps> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button({ variant = "primary", size = "md", className, ...props }, ref) {
    const classes = cn(base, variants[variant], sizes[size], className);

    if ("href" in props && props.href !== undefined) {
      const linkProps = props as ComponentPropsWithoutRef<typeof Link>;
      return <Link ref={ref as never} className={classes} {...linkProps} />;
    }

    return (
      <button ref={ref as never} className={classes} {...(props as ComponentPropsWithoutRef<"button">)} />
    );
  }
);
