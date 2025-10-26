import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBetSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/matches", async (req, res) => {
    try {
      const { sport } = req.query;
      const matches = sport 
        ? await storage.getMatchesBySport(sport as string)
        : await storage.getAllMatches();
      res.json(matches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch matches" });
    }
  });

  app.get("/api/matches/:id", async (req, res) => {
    try {
      const match = await storage.getMatch(req.params.id);
      if (!match) {
        return res.status(404).json({ error: "Match not found" });
      }
      res.json(match);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch match" });
    }
  });

  app.post("/api/bets", async (req, res) => {
    try {
      const validatedBet = insertBetSchema.parse(req.body);
      
      const user = await storage.getUser(validatedBet.userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const currentBalance = parseFloat(user.balance);
      const stake = parseFloat(validatedBet.stake);

      if (currentBalance < stake) {
        return res.status(400).json({ error: "Insufficient balance" });
      }

      const newBalance = (currentBalance - stake).toFixed(2);
      await storage.updateUserBalance(user.id, newBalance);

      const bet = await storage.createBet(validatedBet);
      
      res.status(201).json({ bet, newBalance });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to create bet" });
      }
    }
  });

  app.get("/api/users/:id/bets", async (req, res) => {
    try {
      const bets = await storage.getBetsByUser(req.params.id);
      res.json(bets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bets" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
