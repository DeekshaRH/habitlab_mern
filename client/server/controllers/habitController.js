const Habit = require("../models/Habit");

// GET all habits for a user
const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user.id });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// POST a new habit
const addHabit = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: "Title is required" });

    const habit = new Habit({ title, user: req.user.id });
    await habit.save();
    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// PUT (update) a habit
const updateHabit = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    const habit = await Habit.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { title },
      { new: true }
    );

    if (!habit) return res.status(404).json({ error: "Habit not found" });

    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// DELETE a habit
const deleteHabit = async (req, res) => {
  try {
    const { id } = req.params;

    const habit = await Habit.findOneAndDelete({ _id: id, user: req.user.id });

    if (!habit) return res.status(404).json({ error: "Habit not found" });

    res.json({ message: "Habit deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

module.exports = { getHabits, addHabit, updateHabit, deleteHabit };
