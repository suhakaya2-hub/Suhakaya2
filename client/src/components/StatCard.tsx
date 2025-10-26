import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
}

export function StatCard({ icon: Icon, value, label }: StatCardProps) {
  return (
    <Card className="p-6 hover-elevate" data-testid={`stat-card-${label.toLowerCase()}`}>
      <div className="flex flex-col items-center gap-3 text-center">
        <Icon className="h-8 w-8 text-primary" />
        <div className="text-3xl font-bold" data-testid="text-stat-value">{value}</div>
        <div className="text-sm text-muted-foreground" data-testid="text-stat-label">{label}</div>
      </div>
    </Card>
  );
}
