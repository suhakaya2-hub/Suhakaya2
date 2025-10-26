import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedMatches } from "@/components/FeaturedMatches";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";
import { StatCard } from "@/components/StatCard";
import { Users, TrendingUp, Trophy, Target } from "lucide-react";
import { useState } from "react";
import type { Match } from "@shared/schema";

export default function HomePage() {
  //todo: remove mock functionality
  const mockMatches: Match[] = [
    {
      id: "1",
      homeTeam: "Fenerbahçe",
      awayTeam: "Galatasaray",
      league: "Süper Lig",
      sport: "Futbol",
      matchDate: new Date("2025-10-30T19:00:00"),
      homeOdds: "2.10",
      drawOdds: "3.40",
      awayOdds: "3.20",
      homeForm: "W-W-D",
      awayForm: "W-L-W",
      headToHead: "2-1-2",
    },
    {
      id: "2",
      homeTeam: "Barcelona",
      awayTeam: "Real Madrid",
      league: "La Liga",
      sport: "Futbol",
      matchDate: new Date("2025-10-31T20:00:00"),
      homeOdds: "2.50",
      drawOdds: "3.10",
      awayOdds: "2.80",
      homeForm: "W-W-W",
      awayForm: "D-W-W",
      headToHead: "3-2-0",
    },
    {
      id: "3",
      homeTeam: "Lakers",
      awayTeam: "Warriors",
      league: "NBA",
      sport: "Basketbol",
      matchDate: new Date("2025-11-01T02:00:00"),
      homeOdds: "1.85",
      drawOdds: null,
      awayOdds: "2.15",
      homeForm: "W-L-W",
      awayForm: "W-W-L",
      headToHead: "2-3",
    },
    {
      id: "4",
      homeTeam: "Beşiktaş",
      awayTeam: "Trabzonspor",
      league: "Süper Lig",
      sport: "Futbol",
      matchDate: new Date("2025-11-02T17:00:00"),
      homeOdds: "1.95",
      drawOdds: "3.25",
      awayOdds: "4.10",
      homeForm: "W-D-W",
      awayForm: "L-D-W",
      headToHead: "3-1-1",
    },
    {
      id: "5",
      homeTeam: "Manchester City",
      awayTeam: "Liverpool",
      league: "Premier League",
      sport: "Futbol",
      matchDate: new Date("2025-11-03T15:00:00"),
      homeOdds: "2.20",
      drawOdds: "3.50",
      awayOdds: "3.00",
      homeForm: "W-W-W",
      awayForm: "W-W-D",
      headToHead: "2-2-1",
    },
    {
      id: "6",
      homeTeam: "Celtics",
      awayTeam: "Heat",
      league: "NBA",
      sport: "Basketbol",
      matchDate: new Date("2025-11-04T00:30:00"),
      homeOdds: "1.70",
      drawOdds: null,
      awayOdds: "2.35",
      homeForm: "W-W-W",
      awayForm: "L-W-L",
      headToHead: "3-2",
    },
  ];

  const [selectedMatches] = useState<Match[]>(mockMatches);

  const handleBetClick = (matchId: string) => {
    console.log("Bet clicked for match:", matchId);
    //todo: remove mock functionality - implement actual bet placement
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedMatches matches={selectedMatches} onBetClick={handleBetClick} />
        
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
    </div>
  );
}
