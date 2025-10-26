import { MatchCard } from "./MatchCard";
import type { Match } from "@shared/schema";

interface FeaturedMatchesProps {
  matches: Match[];
  onBetClick?: (match: Match, betType: string, odds: string) => void;
}

export function FeaturedMatches({ matches, onBetClick }: FeaturedMatchesProps) {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Öne Çıkan Maçlar</h2>
          <p className="text-lg text-muted-foreground">
            Bu hafta en popüler karşılaşmalar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} onBetClick={onBetClick} />
          ))}
        </div>
      </div>
    </section>
  );
}
