import type { Metadata } from "next";
import { DashboardManager } from "@/components/dashboard-manager";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Dashboard | ${siteConfig.name}`,
  description: "Protected workspace for managing projects, content, and portfolio updates.",
};

export default function DashboardPage() {
  return (
    <div className="py-8 sm:py-12">
      <DashboardManager />
    </div>
  );
}
