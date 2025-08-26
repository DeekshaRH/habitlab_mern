const express = require("express");
const router = express.Router();
const {
  getHabits,
  addHabit,
  updateHabit,
  deleteHabit,
} = require("../controllers/habitController");
const authenticateUser = require("../middleware/authMiddleware");

router.get("/", authenticateUser, getHabits);
router.post("/", authenticateUser, addHabit);
router.put("/:id", authenticateUser, updateHabit);
router.delete("/:id", authenticateUser, deleteHabit);

module.exports = router;
