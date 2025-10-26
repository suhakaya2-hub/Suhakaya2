import { FeaturedMatches } from "../FeaturedMatches";
import { ThemeProvider } from "../ThemeProvider";

export default function FeaturedMatchesExample() {
  const mockMatches = [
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
  ];

  return (
    <ThemeProvider>
      <FeaturedMatches matches={mockMatches} onBetClick={(id) => console.log("Bet:", id)} />
    </ThemeProvider>
  );
}
