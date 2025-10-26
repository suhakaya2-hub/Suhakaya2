import { Card } from "@/components/ui/card";
import { Search, ChartBar, Trophy } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Maç Seç",
      description: "Favori spor dalınızdan istediğiniz maçı seçin ve oranları inceleyin.",
    },
    {
      icon: ChartBar,
      title: "İstatistikleri İncele",
      description: "Detaylı istatistikler ve form bilgileriyle en doğru tahmini yapın.",
    },
    {
      icon: Trophy,
      title: "Bahis Yap ve Kazan",
      description: "Bahsinizi onaylayın ve maç sonucunu bekleyerek kazancınızı elde edin.",
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nasıl Çalışır?</h2>
          <p className="text-lg text-muted-foreground">
            3 basit adımda bahis yapmaya başlayın
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="p-6 text-center hover-elevate" data-testid={`card-step-${index + 1}`}>
              <div className="flex flex-col items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-muted-foreground/30">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
