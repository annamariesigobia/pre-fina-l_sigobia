const express = require("express");
const router = express.Router();

const { Team } = require("../models");
//routes

router.post("/team", async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({ message: "Error creating team", error });
  }
});

router.get("/team", async (req, res) => {
  try {
    const teams = await Team.findAll();
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: "Error fetching teams", error });
  }
});

module.exports = router;
