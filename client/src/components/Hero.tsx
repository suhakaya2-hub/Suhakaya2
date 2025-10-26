import { Button } from "@/components/ui/button";
import { ArrowRight, Users, TrendingUp, Trophy } from "lucide-react";
import heroImage from "@assets/generated_images/Sports_stadium_hero_image_7922f8a9.png";

export function Hero() {
  return (
    <div className="relative min-h-[70vh] md:min-h-[80vh] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-full min-h-[70vh] md:min-h-[80vh] flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          Akıllı Bahis, Güvenli Kazanç
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
          Maç öncesi bahislerle kazancınızı artırın. Detaylı istatistikler ve güvenilir oranlarla en iyi bahis deneyimi.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            variant="default"
            className="text-base md:text-lg px-8"
            data-testid="button-explore-matches"
          >
            Maçları Keşfet
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base md:text-lg px-8 bg-background/20 backdrop-blur-sm border-white/30 text-white hover:bg-background/30"
            data-testid="button-how-it-works"
          >
            Nasıl Çalışır?
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16 max-w-3xl w-full">
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/10 backdrop-blur-sm">
            <Users className="h-6 w-6 md:h-8 md:w-8 text-white" />
            <div className="text-2xl md:text-3xl font-bold text-white" data-testid="text-stat-users">
              50K+
            </div>
            <div className="text-xs md:text-sm text-white/80">Kullanıcı</div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/10 backdrop-blur-sm">
            <TrendingUp className="h-6 w-6 md:h-8 md:w-8 text-white" />
            <div className="text-2xl md:text-3xl font-bold text-white" data-testid="text-stat-bets">
              1M+
            </div>
            <div className="text-xs md:text-sm text-white/80">Aktif Bahis</div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/10 backdrop-blur-sm">
            <Trophy className="h-6 w-6 md:h-8 md:w-8 text-white" />
            <div className="text-2xl md:text-3xl font-bold text-white" data-testid="text-stat-success">
              98%
            </div>
            <div className="text-xs md:text-sm text-white/80">Başarı</div>
          </div>
        </div>
      </div>
    </div>
  );
}
