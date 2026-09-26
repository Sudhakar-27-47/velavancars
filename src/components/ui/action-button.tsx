import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-display text-sm font-semibold transition-[transform,box-shadow,background-color,border-color,color,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:pointer-events-none before:absolute before:inset-0 before:translate-x-[-110%] before:bg-gradient-to-r before:from-transparent before:via-primary-foreground/18 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[110%] active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[image:var(--gradient-accent)] text-primary-foreground hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]",
        whatsapp:
          "bg-whatsapp text-whatsapp-foreground hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_38px_-10px_var(--whatsapp)]",
        outline:
          "border border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-surface-2/70",
        ghost: "text-muted-foreground hover:text-foreground",
      },
      size: {
        sm: "h-10 px-5",
        md: "h-12 px-7",
        lg: "h-14 px-9 text-base",
        full: "h-12 w-full px-6",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type BaseProps = VariantProps<typeof buttonVariants> & {
  className?: string | undefined;
  children: ReactNode;
};

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  href,
  external,
  ...props
}: BaseProps & { href: string; external?: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
