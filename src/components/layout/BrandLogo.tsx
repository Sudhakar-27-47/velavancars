import logoOnLight from "@/assets/velavan-logo-on-light-sm.webp";
import logoOnDark from "@/assets/velavan-logo-on-dark-sm.webp";
import { BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const LOGOS = { light: logoOnLight, dark: logoOnDark } as const;

/** Transparent logo with a lettering variant per band: dark ink on light surfaces, white on `.theme-dark`. */
export function BrandLogo({
  className,
  loading,
  tone = "light",
}: {
  className?: string;
  loading?: "lazy" | "eager";
  tone?: keyof typeof LOGOS;
}) {
  return (
    <img
      src={LOGOS[tone]}
      alt={`${BUSINESS.name} logo`}
      width={320}
      height={177}
      decoding="async"
      loading={loading}
      className={cn("w-auto object-contain", className)}
    />
  );
}
