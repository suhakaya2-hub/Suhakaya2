import { type User, type InsertUser, type Match, type InsertMatch, type Bet, type InsertBet } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(id: string, newBalance: string): Promise<User | undefined>;
  
  getAllMatches(): Promise<Match[]>;
  getMatch(id: string): Promise<Match | undefined>;
  getMatchesBySport(sport: string): Promise<Match[]>;
  createMatch(match: InsertMatch): Promise<Match>;
  
  getBetsByUser(userId: string): Promise<Bet[]>;
  getBet(id: string): Promise<Bet | undefined>;
  createBet(bet: InsertBet): Promise<Bet>;
  updateBetStatus(id: string, status: string): Promise<Bet | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private matches: Map<string, Match>;
  private bets: Map<string, Bet>;

  constructor() {
    this.users = new Map();
    this.matches = new Map();
    this.bets = new Map();
    this.seedData();
  }

  private seedData() {
    const mockUser: User = {
      id: "mock-user-123",
      username: "demo",
      password: "demo",
      balance: "1000.00",
    };
    this.users.set(mockUser.id, mockUser);

    this.seedMatches();
  }

  private seedMatches() {
    const seedData: Match[] = [
      {
        id: randomUUID(),
        homeTeam: "Fenerbahçe",
        awayTeam: "Galatasaray",
        league: "Süper Lig",
        sport: "Futbol",
        matchDate: new Date("2025-10-30T19:00:00"),
        homeOdds: "2.10",
        drawOdds: "3.40",
        awayOdds: "3.20",
        homeForm: "W-W-D",
        awayForm: "W-L-W",
        headToHead: "2-1-2",
      },
      {
        id: randomUUID(),
        homeTeam: "Barcelona",
        awayTeam: "Real Madrid",
        league: "La Liga",
        sport: "Futbol",
        matchDate: new Date("2025-10-31T20:00:00"),
        homeOdds: "2.50",
        drawOdds: "3.10",
        awayOdds: "2.80",
        homeForm: "W-W-W",
        awayForm: "D-W-W",
        headToHead: "3-2-0",
      },
      {
        id: randomUUID(),
        homeTeam: "Lakers",
        awayTeam: "Warriors",
        league: "NBA",
        sport: "Basketbol",
        matchDate: new Date("2025-11-01T02:00:00"),
        homeOdds: "1.85",
        drawOdds: null,
        awayOdds: "2.15",
        homeForm: "W-L-W",
        awayForm: "W-W-L",
        headToHead: "2-3",
      },
      {
        id: randomUUID(),
        homeTeam: "Beşiktaş",
        awayTeam: "Trabzonspor",
        league: "Süper Lig",
        sport: "Futbol",
        matchDate: new Date("2025-11-02T17:00:00"),
        homeOdds: "1.95",
        drawOdds: "3.25",
        awayOdds: "4.10",
        homeForm: "W-D-W",
        awayForm: "L-D-W",
        headToHead: "3-1-1",
      },
      {
        id: randomUUID(),
        homeTeam: "Manchester City",
        awayTeam: "Liverpool",
        league: "Premier League",
        sport: "Futbol",
        matchDate: new Date("2025-11-03T15:00:00"),
        homeOdds: "2.20",
        drawOdds: "3.50",
        awayOdds: "3.00",
        homeForm: "W-W-W",
        awayForm: "W-W-D",
        headToHead: "2-2-1",
      },
      {
        id: randomUUID(),
        homeTeam: "Celtics",
        awayTeam: "Heat",
        league: "NBA",
        sport: "Basketbol",
        matchDate: new Date("2025-11-04T00:30:00"),
        homeOdds: "1.70",
        drawOdds: null,
        awayOdds: "2.35",
        homeForm: "W-W-W",
        awayForm: "L-W-L",
        headToHead: "3-2",
      },
    ];

    seedData.forEach(match => {
      this.matches.set(match.id, match);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, balance: "1000.00" };
    this.users.set(id, user);
    return user;
  }

  async updateUserBalance(id: string, newBalance: string): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, balance: newBalance };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllMatches(): Promise<Match[]> {
    return Array.from(this.matches.values()).sort((a, b) => 
      new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime()
    );
  }

  async getMatch(id: string): Promise<Match | undefined> {
    return this.matches.get(id);
  }

  async getMatchesBySport(sport: string): Promise<Match[]> {
    return Array.from(this.matches.values())
      .filter(match => match.sport.toLowerCase() === sport.toLowerCase())
      .sort((a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime());
  }

  async createMatch(insertMatch: InsertMatch): Promise<Match> {
    const id = randomUUID();
    const match: Match = { 
      ...insertMatch, 
      id,
      drawOdds: insertMatch.drawOdds ?? null,
      homeForm: insertMatch.homeForm ?? null,
      awayForm: insertMatch.awayForm ?? null,
      headToHead: insertMatch.headToHead ?? null,
    };
    this.matches.set(id, match);
    return match;
  }

  async getBetsByUser(userId: string): Promise<Bet[]> {
    return Array.from(this.bets.values())
      .filter(bet => bet.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getBet(id: string): Promise<Bet | undefined> {
    return this.bets.get(id);
  }

  async createBet(insertBet: InsertBet): Promise<Bet> {
    const id = randomUUID();
    const bet: Bet = { 
      ...insertBet, 
      id, 
      createdAt: new Date(),
      status: "pending"
    };
    this.bets.set(id, bet);
    return bet;
  }

  async updateBetStatus(id: string, status: string): Promise<Bet | undefined> {
    const bet = this.bets.get(id);
    if (!bet) return undefined;
    
    const updatedBet = { ...bet, status };
    this.bets.set(id, updatedBet);
    return updatedBet;
  }
}

export const storage = new MemStorage();
