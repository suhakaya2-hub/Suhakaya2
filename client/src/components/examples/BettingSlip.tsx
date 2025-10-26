import { BettingSlip } from "../BettingSlip";
import { ThemeProvider } from "../ThemeProvider";
import { BettingProvider } from "@/contexts/BettingContext";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";

export default function BettingSlipExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BettingProvider>
          <div className="p-6 max-w-md">
            <BettingSlip />
          </div>
          <Toaster />
        </BettingProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
