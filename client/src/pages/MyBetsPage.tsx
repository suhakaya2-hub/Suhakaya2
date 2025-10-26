import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { Bet } from "@shared/schema";
import { Clock, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { BettingSlip } from "@/components/BettingSlip";
import { useBetting } from "@/contexts/BettingContext";

export default function MyBetsPage() {
  const [bettingSlipOpen, setBettingSlipOpen] = useState(false);
  const { userId } = useBetting();

  const { data: bets = [], isLoading } = useQuery<Bet[]>({
    queryKey: [`/api/users/${userId}/bets`],
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary";
      case "won":
        return "default";
      case "lost":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Beklemede";
      case "won":
        return "Kazandı";
      case "lost":
        return "Kaybetti";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenBettingSlip={() => setBettingSlipOpen(true)} />
      <main className="flex-1 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Bahislerim</h1>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Bahisler yükleniyor...</p>
            </div>
          ) : bets.length === 0 ? (
            <div className="text-center py-12">
              <Card className="p-12">
                <TrendingUp className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h2 className="text-xl font-semibold mb-2">Henüz bahis yapmadınız</h2>
                <p className="text-muted-foreground">
                  Maçlara bahis yapmak için ana sayfaya gidin
                </p>
              </Card>
            </div>
          ) : (
            <div className="grid gap-4">
              {bets.map((bet) => (
                <Card key={bet.id} className="p-6" data-testid={`bet-card-${bet.id}`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={getStatusBadgeVariant(bet.status)} data-testid="badge-bet-status">
                          {getStatusText(bet.status)}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span data-testid="text-bet-date">
                            {new Date(bet.createdAt).toLocaleDateString("tr-TR", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <div className="font-medium" data-testid="text-bet-type">{bet.betType}</div>
                          <div className="text-sm text-muted-foreground">Bahis ID: {bet.id}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 md:items-center">
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground mb-1">Oran</div>
                        <div className="text-2xl font-mono font-bold text-primary" data-testid="text-bet-odds">
                          {bet.odds}
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-sm text-muted-foreground mb-1">Bahis</div>
                        <div className="text-lg font-semibold" data-testid="text-bet-stake">
                          {parseFloat(bet.stake).toFixed(2)} ₺
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-sm text-muted-foreground mb-1">Potansiyel</div>
                        <div className="text-lg font-bold text-primary" data-testid="text-bet-potential">
                          {parseFloat(bet.potentialReturn).toFixed(2)} ₺
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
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
    </div>
  );
}
