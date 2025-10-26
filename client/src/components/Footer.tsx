import { Trophy } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  const footerSections = [
    {
      title: "Hakkımızda",
      links: [
        { label: "Biz Kimiz", href: "/about" },
        { label: "Kariyer", href: "/careers" },
        { label: "İletişim", href: "/contact" },
      ],
    },
    {
      title: "Sporlar",
      links: [
        { label: "Futbol", href: "/sports/football" },
        { label: "Basketbol", href: "/sports/basketball" },
        { label: "Tenis", href: "/sports/tennis" },
      ],
    },
    {
      title: "Yardım",
      links: [
        { label: "SSS", href: "/faq" },
        { label: "Nasıl Oynanır", href: "/how-to-play" },
        { label: "Destek", href: "/support" },
      ],
    },
    {
      title: "Yasal",
      links: [
        { label: "Kullanım Koşulları", href: "/terms" },
        { label: "Gizlilik Politikası", href: "/privacy" },
        { label: "Sorumlu Bahis", href: "/responsible-gaming" },
      ],
    },
  ];

  return (
    <footer className="w-full border-t bg-card mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <a className="text-sm text-muted-foreground hover:text-foreground">
                        {link.label}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">BahisMax</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © 2025 BahisMax. Tüm hakları saklıdır. 18+ Sorumlu bahis oynayın.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
