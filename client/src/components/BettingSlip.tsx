import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { X, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useBetting } from "@/contexts/BettingContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function BettingSlip() {
  const { selections, removeSelection, clearSelections, balance, updateBalance, userId } = useBetting();
  const [stake, setStake] = useState<string>("10");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const placeBetMutation = useMutation({
    mutationFn: async (betData: {
      userId: string;
      matchId: string;
      betType: string;
      odds: string;
      stake: string;
      potentialReturn: string;
    }) => {
      const res = await apiRequest("POST", "/api/bets", betData);
      return await res.json();
    },
    onSuccess: (data: { bet: any; newBalance: string }) => {
      toast({
        title: "Bahis Başarılı!",
        description: `Bahsiniz onaylandı. Yeni bakiye: ${data.newBalance} ₺`,
      });
      updateBalance(parseFloat(data.newBalance));
      clearSelections();
      setStake("10");
      queryClient.invalidateQueries({ queryKey: [`/api/users/${userId}/bets`] });
    },
    onError: (error: Error) => {
      toast({
        title: "Hata",
        description: error.message || "Bahis oluşturulamadı",
        variant: "destructive",
      });
    },
  });

  const totalOdds = selections.reduce(
    (acc, sel) => acc * parseFloat(sel.odds),
    1
  );

  const potentialReturn = parseFloat(stake || "0") * totalOdds;

  const handlePlaceBet = async () => {
    const stakeNum = parseFloat(stake);
    if (stakeNum <= 0 || selections.length === 0) return;

    if (stakeNum > balance) {
      toast({
        title: "Yetersiz Bakiye",
        description: "Bahis tutarı bakiyenizden fazla olamaz",
        variant: "destructive",
      });
      return;
    }

    for (const selection of selections) {
      await placeBetMutation.mutateAsync({
        userId,
        matchId: selection.matchId,
        betType: selection.betType,
        odds: selection.odds,
        stake: (stakeNum / selections.length).toFixed(2),
        potentialReturn: (potentialReturn / selections.length).toFixed(2),
      });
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
                    onClick={() => removeSelection(selection.matchId)}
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
                disabled={!stake || parseFloat(stake) <= 0 || placeBetMutation.isPending}
                data-testid="button-confirm-bet"
              >
                {placeBetMutation.isPending ? "İşleniyor..." : "Bahsi Onayla"}
              </Button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
