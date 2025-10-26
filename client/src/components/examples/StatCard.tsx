import { StatCard } from "../StatCard";
import { ThemeProvider } from "../ThemeProvider";
import { Users } from "lucide-react";

export default function StatCardExample() {
  return (
    <ThemeProvider>
      <div className="p-6 max-w-xs">
        <StatCard icon={Users} value="50K+" label="Toplam Kullanıcı" />
      </div>
    </ThemeProvider>
  );
}
