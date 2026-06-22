const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
  generateTrip,
  getTrips,
  updateTrip,
  deleteTrip,
  regenerateDay,
  getTrip
} = require("../controllers/tripController");

const router = express.Router();

router.get("/", protect, getTrips);

router.get("/:id", protect, getTrip);

router.post("/generate", protect, generateTrip);

router.put("/:id", protect, updateTrip);

router.delete("/:id", protect, deleteTrip);

router.post(
  "/:id/regenerate",
  protect,
  regenerateDay
);

module.exports = router;