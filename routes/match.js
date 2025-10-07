const express = require("express");
const router = express.Router();

const { Task } = require("../models");
//routes
router.post("/match", async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json(match);
  } catch (error) {
    res.status(500).json({ message: "Error creating match", error });
  }
});

// Get all matches with associated teams
router.get("/match", async (req, res) => {
  try {
    const matches = await Match.findAll({
      include: [
        { model: Team, as: "HomeTeam", attributes: ["id", "name"] },
        { model: Team, as: "AwayTeam", attributes: ["id", "name"] },
      ],
    });
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: "Error fetching matches", error });
  }
});

// Update match (score, date, etc)
router.put("/match/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [updated] = await Match.update(req.body, { where: { id } });

    if (updated) {
      const updatedMatch = await Match.findByPk(id);
      return res.json({ message: "Match updated", match: updatedMatch });
    }
    res.status(404).json({ message: "Match not found" });
  } catch (error) {
    res.status(500).json({ message: "Error updating match", error });
  }
});

module.exports = router;
