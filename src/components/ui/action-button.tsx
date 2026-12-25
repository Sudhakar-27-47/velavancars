import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full text-base font-bold leading-none transition-colors duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-foreground hover:text-background",
        whatsapp: "bg-whatsapp text-whatsapp-foreground hover:brightness-90",
        outline:
          "border border-border bg-card text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground",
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
}: BaseProps & {
  href: string;
  external?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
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

const splitTones = {
  primary:
    "bg-primary text-primary-foreground group-hover/split:bg-foreground group-hover/split:text-background",
  light: "bg-white text-black group-hover/split:bg-primary group-hover/split:text-white",
} as const;

/** Signature CTA: a pill label joined to a circular arrow. */
export function SplitLink({
  children,
  tone = "primary",
  external,
  className,
  ...props
}: {
  children: ReactNode;
  tone?: keyof typeof splitTones;
  external?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const part = cn(
    "flex h-12 items-center rounded-full transition-colors duration-300",
    splitTones[tone],
  );
  return (
    <a
      className={cn("group/split inline-flex w-fit items-center rounded-full", className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      <span className={cn(part, "gap-2 px-6 text-base leading-none font-bold")}>{children}</span>
      <ArrowBadge className={splitTones[tone]} />
    </a>
  );
}

/** Round arrow used by SplitLink and on cards. Decorative: the parent carries the label. */
export function ArrowBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-300",
        className,
      )}
    >
      <ArrowUpRight
        size={22}
        className="transition-transform duration-300 group-hover:rotate-45 group-hover/split:rotate-45"
      />
    </span>
  );
}
