const express = require("express");
const Skill = require("../models/Skill");
const auth = require("../middleware/auth");

const router = express.Router();

// GET skills
router.get("/", auth, async (req, res) => {
  try {
    const skills = await Skill.find({ user: req.user.id });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ADD skill
router.post("/", auth, async (req, res) => {
  try {
    const { name, level, progress } = req.body;

    if (!name || !level) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const skill = new Skill({
      name,
      level,
      progress: progress || 0,
      user: req.user.id, // ✅ THIS IS THE FIX
    });

    await skill.save();
    res.json(skill);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE skill
router.delete("/:id", auth, async (req, res) => {
  try {
    const skill = await Skill.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    await skill.deleteOne();
    res.json({ message: "Skill deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
