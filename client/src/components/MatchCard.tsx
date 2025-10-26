import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp, History, Home } from "lucide-react";
import type { Match } from "@shared/schema";

interface MatchCardProps {
  match: Match;
  onBetClick?: (matchId: string) => void;
}

export function MatchCard({ match, onBetClick }: MatchCardProps) {
  const matchDate = new Date(match.matchDate);
  const timeString = matchDate.toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dateString = matchDate.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
  });

  return (
    <Card className="p-6 hover-elevate active-elevate-2" data-testid={`card-match-${match.id}`}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="text-xs">
            {match.league}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span data-testid="text-match-time">{dateString} {timeString}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 items-center">
          <div className="text-center">
            <div className="text-lg font-semibold" data-testid="text-home-team">{match.homeTeam}</div>
            <div className="text-2xl md:text-3xl font-mono font-bold text-primary mt-2" data-testid="text-home-odds">
              {match.homeOdds}
            </div>
          </div>

          <div className="text-center">
            {match.drawOdds && (
              <>
                <div className="text-sm text-muted-foreground">Beraberlik</div>
                <div className="text-2xl md:text-3xl font-mono font-bold text-primary mt-2" data-testid="text-draw-odds">
                  {match.drawOdds}
                </div>
              </>
            )}
          </div>

          <div className="text-center">
            <div className="text-lg font-semibold" data-testid="text-away-team">{match.awayTeam}</div>
            <div className="text-2xl md:text-3xl font-mono font-bold text-primary mt-2" data-testid="text-away-odds">
              {match.awayOdds}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-3 border-t">
          <div className="flex flex-col items-center gap-1">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Form</span>
            <span className="text-sm font-medium" data-testid="text-home-form">{match.homeForm || "N/A"}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <History className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Karşılaşma</span>
            <span className="text-sm font-medium" data-testid="text-head-to-head">{match.headToHead || "N/A"}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Home className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Form</span>
            <span className="text-sm font-medium" data-testid="text-away-form">{match.awayForm || "N/A"}</span>
          </div>
        </div>

        <Button
          className="w-full"
          onClick={() => onBetClick?.(match.id)}
          data-testid="button-place-bet"
        >
          Bahis Yap
        </Button>
      </div>
    </Card>
  );
}
