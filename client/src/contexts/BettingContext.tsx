import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import type { Match } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export interface BetSelection {
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  betType: string;
  odds: string;
}

interface BettingContextType {
  selections: BetSelection[];
  addSelection: (match: Match, betType: string, odds: string) => void;
  removeSelection: (matchId: string) => void;
  clearSelections: () => void;
  balance: number;
  updateBalance: (newBalance: number) => void;
  userId: string;
}

const BettingContext = createContext<BettingContextType | undefined>(undefined);

const MOCK_USER_ID = "mock-user-123";

export function BettingProvider({ children }: { children: ReactNode }) {
  const [selections, setSelections] = useState<BetSelection[]>([]);
  const [balance, setBalance] = useState<number>(1000);

  const { data: userData } = useQuery<{ id: string; username: string; balance: string }>({
    queryKey: [`/api/users/${MOCK_USER_ID}`],
  });

  useEffect(() => {
    if (userData?.balance) {
      setBalance(parseFloat(userData.balance));
    }
  }, [userData]);

  const addSelection = (match: Match, betType: string, odds: string) => {
    setSelections(prev => {
      const existing = prev.find(s => s.matchId === match.id);
      if (existing) {
        return prev.map(s => 
          s.matchId === match.id 
            ? { ...s, betType, odds }
            : s
        );
      }
      return [
        ...prev,
        {
          matchId: match.id,
          homeTeam: match.homeTeam,
          awayTeam: match.awayTeam,
          betType,
          odds,
        },
      ];
    });
  };

  const removeSelection = (matchId: string) => {
    setSelections(prev => prev.filter(s => s.matchId !== matchId));
  };

  const clearSelections = () => {
    setSelections([]);
  };

  const updateBalance = (newBalance: number) => {
    setBalance(newBalance);
  };

  return (
    <BettingContext.Provider
      value={{
        selections,
        addSelection,
        removeSelection,
        clearSelections,
        balance,
        updateBalance,
        userId: MOCK_USER_ID,
      }}
    >
      {children}
    </BettingContext.Provider>
  );
}

export function useBetting() {
  const context = useContext(BettingContext);
  if (!context) {
    throw new Error("useBetting must be used within BettingProvider");
  }
  return context;
}
