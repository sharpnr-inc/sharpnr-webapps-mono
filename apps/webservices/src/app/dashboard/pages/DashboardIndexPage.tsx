import { FeaturePlaceholder } from "@/shared/FeaturePlaceholder";
import { LayoutDashboard } from "lucide-react";

export default function DashboardIndexPage() {
  return (
    <FeaturePlaceholder
      icon={LayoutDashboard}
      title="Dashboard"
      description="The overview of your organization's Webservices workspace."
    />
  );
}
