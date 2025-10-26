import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BettingSlip } from "@/components/BettingSlip";
import { MatchCard } from "@/components/MatchCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import type { Match } from "@shared/schema";
import { useBetting } from "@/contexts/BettingContext";
import { useState } from "react";
import { Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export default function SportsPage() {
  const [bettingSlipOpen, setBettingSlipOpen] = useState(false);
  const [selectedSport, setSelectedSport] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const { addSelection } = useBetting();

  const { data: matches = [], isLoading } = useQuery<Match[]>({
    queryKey: ["/api/matches", selectedSport !== "all" ? `?sport=${selectedSport}` : ""],
  });

  const filteredMatches = matches.filter(match => {
    const searchLower = searchQuery.toLowerCase();
    return (
      match.homeTeam.toLowerCase().includes(searchLower) ||
      match.awayTeam.toLowerCase().includes(searchLower) ||
      match.league.toLowerCase().includes(searchLower)
    );
  });

  const handleBetClick = (match: Match, betType: string, odds: string) => {
    addSelection(match, betType, odds);
    setBettingSlipOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenBettingSlip={() => setBettingSlipOpen(true)} />
      <main className="flex-1">
        <div className="py-8 md:py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">Tüm Maçlar</h1>
            
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <Label htmlFor="search" className="sr-only">Ara</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    type="search"
                    placeholder="Takım veya lig ara..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                    data-testid="input-search"
                  />
                </div>
              </div>

              <div className="w-full md:w-48">
                <Label htmlFor="sport-filter" className="sr-only">Spor</Label>
                <Select value={selectedSport} onValueChange={setSelectedSport}>
                  <SelectTrigger id="sport-filter" data-testid="select-sport">
                    <SelectValue placeholder="Spor seç" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tüm Sporlar</SelectItem>
                    <SelectItem value="Futbol">Futbol</SelectItem>
                    <SelectItem value="Basketbol">Basketbol</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-6">
              <Button
                variant={selectedSport === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSport("all")}
                data-testid="button-filter-all"
              >
                Tümü ({matches.length})
              </Button>
              <Button
                variant={selectedSport === "Futbol" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSport("Futbol")}
                data-testid="button-filter-football"
              >
                Futbol
              </Button>
              <Button
                variant={selectedSport === "Basketbol" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSport("Basketbol")}
                data-testid="button-filter-basketball"
              >
                Basketbol
              </Button>
            </div>
          </div>
        </div>

        <div className="py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Maçlar yükleniyor...</p>
              </div>
            ) : filteredMatches.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Sonuç bulunamadı</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {filteredMatches.map((match) => (
                  <MatchCard key={match.id} match={match} onBetClick={handleBetClick} />
                ))}
              </div>
            )}
          </div>
        </div>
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
