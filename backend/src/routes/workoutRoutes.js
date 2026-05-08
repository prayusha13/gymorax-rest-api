const express = require("express");

const {
  createWorkout,
  getWorkouts,
  updateWorkout,
  deleteWorkout,
} = require("../controllers/workoutController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE + GET
router
  .route("/")
  .post(protect, createWorkout)
  .get(protect, getWorkouts);


// UPDATE + DELETE
router
  .route("/:id")
  .put(protect, updateWorkout)
  .delete(protect, deleteWorkout);

module.exports = router;