import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Trophy, TrendingUp, Menu, X, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useBetting } from "@/contexts/BettingContext";
import { Badge } from "@/components/ui/badge";

interface NavbarProps {
  onOpenBettingSlip?: () => void;
}

export function Navbar({ onOpenBettingSlip }: NavbarProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { balance, selections } = useBetting();
  
  const navItems = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/sports", label: "Spor" },
    { href: "/my-bets", label: "Bahislerim" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md">
              <Trophy className="h-6 w-6 md:h-7 md:w-7 text-primary" />
              <span className="text-lg md:text-xl font-bold">BahisMax</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} data-testid={`link-nav-${item.label.toLowerCase()}`}>
                <Button
                  variant={location === item.href ? "secondary" : "ghost"}
                  size="sm"
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-md bg-card border">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium" data-testid="text-balance">{balance.toFixed(2)} ₺</span>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onOpenBettingSlip}
              data-testid="button-open-betting-slip"
            >
              <ShoppingCart className="h-5 w-5" />
              {selections.length > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  data-testid="badge-selection-count"
                >
                  {selections.length}
                </Badge>
              )}
            </Button>

            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={location === item.href ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <div className="flex items-center gap-2 px-4 py-3 mt-2 rounded-md bg-card border">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Bakiye: {balance.toFixed(2)} ₺</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
