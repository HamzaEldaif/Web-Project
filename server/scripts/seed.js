// Adds the 12 starter exercises (only if the collection is empty).
// Usage: npm run seed
import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../src/models/User.js";
import Exercise from "../src/models/Exercise.js";

const starter = [
  { name: "Running",    type: "Cardio",      level: "Beginner",     caloriesPerMinute: 10, durationMin: 30, targetMuscle: "Legs" },
  { name: "Jump Rope",  type: "Cardio",      level: "Intermediate", caloriesPerMinute: 12, durationMin: 15, targetMuscle: "Full Body" },
  { name: "Cycling",    type: "Cardio",      level: "Beginner",     caloriesPerMinute: 8,  durationMin: 40, targetMuscle: "Legs" },
  { name: "Swimming",   type: "Cardio",      level: "Intermediate", caloriesPerMinute: 9,  durationMin: 30, targetMuscle: "Full Body" },
  { name: "Burpees",    type: "Cardio",      level: "Advanced",     caloriesPerMinute: 14, durationMin: 10, targetMuscle: "Full Body" },
  { name: "Push-ups",   type: "Strength",    level: "Beginner",     caloriesPerMinute: 7,  durationMin: 10, targetMuscle: "Chest" },
  { name: "Squats",     type: "Strength",    level: "Beginner",     caloriesPerMinute: 6,  durationMin: 15, targetMuscle: "Legs" },
  { name: "Lunges",     type: "Strength",    level: "Intermediate", caloriesPerMinute: 6,  durationMin: 15, targetMuscle: "Legs" },
  { name: "Pull-ups",   type: "Strength",    level: "Advanced",     caloriesPerMinute: 8,  durationMin: 10, targetMuscle: "Back" },
  { name: "Plank",      type: "Strength",    level: "Beginner",     caloriesPerMinute: 4,  durationMin: 5,  targetMuscle: "Core" },
  { name: "Yoga Flow",  type: "Flexibility", level: "Beginner",     caloriesPerMinute: 3,  durationMin: 30, targetMuscle: "Full Body" },
  { name: "Stretching", type: "Flexibility", level: "Beginner",     caloriesPerMinute: 2,  durationMin: 15, targetMuscle: "Full Body" },
];

await mongoose.connect(process.env.MONGODB_URI);

if ((await Exercise.countDocuments()) > 0) {
  console.log("Exercises already exist. Nothing to do.");
} else {
  // Starter records need an owner, so create a "Fitness App Team" account.
  const password = process.env.SEED_USER_PASSWORD || crypto.randomBytes(12).toString("hex");
  const owner = await User.create({
    name: "Fitness App Team",
    email: "team@fitness-app.local",
    passwordHash: await bcrypt.hash(password, 10),
  });
  await Exercise.insertMany(starter.map((exercise) => ({ ...exercise, owner: owner._id })));
  console.log(`Inserted ${starter.length} exercises owned by ${owner.email}.`);
}

await mongoose.disconnect();
