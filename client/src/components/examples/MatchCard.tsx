import { MatchCard } from "../MatchCard";
import { ThemeProvider } from "../ThemeProvider";

export default function MatchCardExample() {
  const mockMatch = {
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
  };

  return (
    <ThemeProvider>
      <div className="p-6 max-w-md">
        <MatchCard match={mockMatch} onBetClick={(id) => console.log("Bet clicked:", id)} />
      </div>
    </ThemeProvider>
  );
}
