export type PackageTargetType = "student" | "advisor" | "institution";

export interface SubscriptionPackage {
  id: string;
  name: string;
  target: PackageTargetType;
  badge?: string;
  description: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  priceLabel?: string;
  studentLimit: number | "unlimited";
  advisorLimit: number | "unlimited";
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}
