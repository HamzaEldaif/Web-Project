import { Router } from "express";
import mongoose from "mongoose";
import Exercise from "../models/Exercise.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/helpers.js";

const router = Router();

// Only these fields can be set by the client. "owner" is never taken from the body.
const FIELDS = ["name", "type", "level", "caloriesPerMinute", "durationMin", "targetMuscle"];

function pickFields(body) {
  const data = {};
  for (const field of FIELDS) {
    if (body && body[field] !== undefined) data[field] = body[field];
  }
  return data;
}

// Loads the record and makes sure the logged-in user owns it.
// Sends the error response itself and returns null if the request must stop.
async function loadOwnedExercise(req, res) {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid exercise id." });
    return null;
  }
  const exercise = await Exercise.findById(id);
  if (!exercise) {
    res.status(404).json({ message: "Exercise not found." });
    return null;
  }
  if (exercise.owner.toString() !== req.session.userId) {
    res.status(403).json({ message: "You can only change your own exercises." });
    return null;
  }
  return exercise;
}

// GET /api/exercises - all records (public)
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const exercises = await Exercise.find().sort({ createdAt: -1 }).populate("owner", "name");
    res.json({ exercises });
  })
);

// GET /api/exercises/:id - one record (public)
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid exercise id." });
    }
    const exercise = await Exercise.findById(req.params.id).populate("owner", "name");
    if (!exercise) return res.status(404).json({ message: "Exercise not found." });
    res.json({ exercise });
  })
);

// POST /api/exercises - create (logged-in users only)
router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const exercise = await Exercise.create({
      ...pickFields(req.body),
      owner: req.session.userId,
    });
    await exercise.populate("owner", "name");
    res.status(201).json({ exercise });
  })
);

// PUT /api/exercises/:id - update (owner only)
router.put(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const exercise = await loadOwnedExercise(req, res);
    if (!exercise) return;
    exercise.set(pickFields(req.body));
    await exercise.save(); // runs the schema validators
    await exercise.populate("owner", "name");
    res.json({ exercise });
  })
);

// DELETE /api/exercises/:id - delete (owner only)
router.delete(
  "/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const exercise = await loadOwnedExercise(req, res);
    if (!exercise) return;
    await exercise.deleteOne();
    res.json({ message: "Exercise deleted." });
  })
);

export default router;
