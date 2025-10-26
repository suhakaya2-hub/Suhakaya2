import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedMatches } from "@/components/FeaturedMatches";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";
import { StatCard } from "@/components/StatCard";
import { BettingSlip } from "@/components/BettingSlip";
import { Users, TrendingUp, Trophy, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Match } from "@shared/schema";
import { useBetting } from "@/contexts/BettingContext";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export default function HomePage() {
  const [bettingSlipOpen, setBettingSlipOpen] = useState(false);
  const { data: matches = [], isLoading } = useQuery<Match[]>({
    queryKey: ["/api/matches"],
  });
  const { addSelection } = useBetting();

  const handleBetClick = (match: Match, betType: string, odds: string) => {
    addSelection(match, betType, odds);
    setBettingSlipOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenBettingSlip={() => setBettingSlipOpen(true)} />
      <main className="flex-1">
        <Hero />
        {isLoading ? (
          <section className="py-12 md:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
              <div className="text-center">Maçlar yükleniyor...</div>
            </div>
          </section>
        ) : (
          <FeaturedMatches matches={matches} onBetClick={handleBetClick} />
        )}
        
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Platform İstatistikleri</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <StatCard icon={Users} value="50K+" label="Toplam Kullanıcı" />
              <StatCard icon={TrendingUp} value="1M+" label="Aktif Bahis" />
              <StatCard icon={Trophy} value="98%" label="Başarı Oranı" />
              <StatCard icon={Target} value="24/7" label="Destek" />
            </div>
          </div>
        </section>

        <HowItWorks />
      </main>
      <Footer />

      <Sheet open={bettingSlipOpen} onOpenChange={setBettingSlipOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Bahis Kuponu</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <BettingSlip />
          </div>
        </SheetContent>
      </Sheet>

      <div className="hidden lg:block fixed right-4 top-24 w-80 z-40">
        <BettingSlip />
      </div>
    </div>
  );
}
