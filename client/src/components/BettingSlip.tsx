import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { X, TrendingUp } from "lucide-react";
import { useState } from "react";

interface BetSelection {
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  betType: string;
  odds: string;
}

interface BettingSlipProps {
  selections?: BetSelection[];
  onRemoveSelection?: (matchId: string) => void;
  onPlaceBet?: (stake: number) => void;
}

export function BettingSlip({ selections = [], onRemoveSelection, onPlaceBet }: BettingSlipProps) {
  const [stake, setStake] = useState<string>("10");

  const totalOdds = selections.reduce(
    (acc, sel) => acc * parseFloat(sel.odds),
    1
  );

  const potentialReturn = parseFloat(stake || "0") * totalOdds;

  const handlePlaceBet = () => {
    const stakeNum = parseFloat(stake);
    if (stakeNum > 0 && selections.length > 0) {
      onPlaceBet?.(stakeNum);
      console.log("Bet placed:", { stake: stakeNum, selections, potentialReturn });
    }
  };

  return (
    <Card className="p-6" data-testid="card-betting-slip">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Bahis Kuponu</h3>
          <Badge variant="secondary" data-testid="badge-selection-count">
            {selections.length} Seçim
          </Badge>
        </div>

        {selections.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            <p>Henüz seçim yapmadınız</p>
            <p className="text-sm mt-2">Bahis yapmak için maç seçin</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-2">
              {selections.map((selection) => (
                <div
                  key={selection.matchId}
                  className="flex items-start justify-between gap-2 p-3 rounded-md bg-muted"
                  data-testid={`bet-selection-${selection.matchId}`}
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      {selection.homeTeam} vs {selection.awayTeam}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {selection.betType}
                    </div>
                    <div className="text-lg font-mono font-bold text-primary mt-1" data-testid="text-selection-odds">
                      {selection.odds}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => onRemoveSelection?.(selection.matchId)}
                    data-testid="button-remove-selection"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div>
                <Label htmlFor="stake" className="text-sm font-medium">
                  Bahis Miktarı (₺)
                </Label>
                <Input
                  id="stake"
                  type="number"
                  min="1"
                  step="1"
                  value={stake}
                  onChange={(e) => setStake(e.target.value)}
                  className="mt-2"
                  data-testid="input-stake"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-md bg-muted">
                <span className="text-sm text-muted-foreground">Toplam Oran</span>
                <span className="text-lg font-mono font-bold" data-testid="text-total-odds">
                  {totalOdds.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-md bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Potansiyel Kazanç</span>
                </div>
                <span className="text-2xl font-bold text-primary" data-testid="text-potential-return">
                  {potentialReturn.toFixed(2)} ₺
                </span>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handlePlaceBet}
                disabled={!stake || parseFloat(stake) <= 0}
                data-testid="button-confirm-bet"
              >
                Bahsi Onayla
              </Button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
