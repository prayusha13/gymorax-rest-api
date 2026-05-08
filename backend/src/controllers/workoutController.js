const Workout = require("../models/Workout");


// CREATE WORKOUT
const createWorkout = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const workout = await Workout.create({
      title,
      description,
      status,
      user: req.user._id,
    });

    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL WORKOUTS OF LOGGED IN USER
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({
      user: req.user._id,
    });

    res.status(200).json(workouts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// UPDATE WORKOUT
const updateWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found",
      });
    }

    // owner check
    if (workout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const updatedWorkout = await Workout.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedWorkout);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE WORKOUT
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      return res.status(404).json({
        message: "Workout not found",
      });
    }

    // owner check
    if (workout.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    await workout.deleteOne();

    res.status(200).json({
      message: "Workout deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createWorkout,
  getWorkouts,
  updateWorkout,
  deleteWorkout,
};