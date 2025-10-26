import { BettingSlip } from "../BettingSlip";
import { ThemeProvider } from "../ThemeProvider";

export default function BettingSlipExample() {
  const mockSelections = [
    {
      matchId: "1",
      homeTeam: "Fenerbahçe",
      awayTeam: "Galatasaray",
      betType: "Fenerbahçe Kazanır",
      odds: "2.10",
    },
    {
      matchId: "2",
      homeTeam: "Barcelona",
      awayTeam: "Real Madrid",
      betType: "Beraberlik",
      odds: "3.40",
    },
  ];

  return (
    <ThemeProvider>
      <div className="p-6 max-w-md">
        <BettingSlip
          selections={mockSelections}
          onRemoveSelection={(id) => console.log("Remove:", id)}
          onPlaceBet={(stake) => console.log("Place bet:", stake)}
        />
      </div>
    </ThemeProvider>
  );
}
