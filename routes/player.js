const express = require("express");
const router = express.Router();

const { Player } = require("../models");
//routes

router.post("/player", async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json(player);
  } catch (error) {
    res.status(500).json({ message: "Error creating player", error });
  }
});

// Get players (optionally by team)
router.get("/player", async (req, res) => {
  try {
    const { teamId } = req.query;
    const where = teamId ? { teamId } : {};
    const players = await Player.findAll({ where });
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: "Error fetching players", error });
  }
});

module.exports = router;
