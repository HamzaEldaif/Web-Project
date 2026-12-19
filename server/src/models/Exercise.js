import mongoose from "mongoose";

export const TYPES = ["Cardio", "Strength", "Flexibility"];
export const LEVELS = ["Beginner", "Intermediate", "Advanced"];

const exerciseSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true, minlength: [2, "Name must be at least 2 characters"], maxlength: [60, "Name must be at most 60 characters"] },
    type: { type: String, required: [true, "Type is required"], enum: { values: TYPES, message: "Type must be Cardio, Strength or Flexibility" } },
    level: { type: String, required: [true, "Level is required"], enum: { values: LEVELS, message: "Level must be Beginner, Intermediate or Advanced" } },
    caloriesPerMinute: { type: Number, required: [true, "Calories per minute is required"], min: [1, "Calories per minute must be at least 1"], max: [50, "Calories per minute must be at most 50"] },
    durationMin: { type: Number, required: [true, "Suggested duration is required"], min: [1, "Duration must be at least 1 minute"], max: [300, "Duration must be at most 300 minutes"] },
    targetMuscle: { type: String, required: [true, "Target muscle is required"], trim: true, maxlength: [40, "Target muscle must be at most 40 characters"] },
    // The user who created this record. Set by the server from the session.
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export default mongoose.model("Exercise", exerciseSchema);
