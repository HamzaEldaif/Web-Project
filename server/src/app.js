import express from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import exerciseRoutes from "./routes/exercises.js";
import { allowedOrigins, originGuard } from "./middleware/helpers.js";

const isProd = process.env.NODE_ENV === "production";

if (!process.env.SESSION_SECRET || !process.env.MONGODB_URI) {
  throw new Error("SESSION_SECRET and MONGODB_URI must be set (see .env.example).");
}

const app = express();
app.disable("x-powered-by");
// Render runs behind a proxy; needed so "secure" cookies work over HTTPS.
app.set("trust proxy", 1);

app.use(
  cors({
    origin(origin, callback) {
      // No Origin header = same-origin request, proxy, Postman, curl.
      if (!origin || allowedOrigins().includes(origin.replace(/\/$/, ""))) {
        return callback(null, true);
      }
      callback(null, false);
    },
    credentials: true, // lets the browser send/receive the session cookie
  })
);
app.use(express.json({ limit: "10kb" }));
app.use(originGuard);

app.use(
  session({
    name: "sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI, collectionName: "sessions" }),
    cookie: {
      httpOnly: true, // JavaScript in the browser cannot read it
      secure: isProd, // HTTPS only in production
      sameSite: isProd ? "none" : "lax", // "none" is needed if client and API are on different sites
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    },
  })
);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/exercises", exerciseRoutes);

app.use("/api", (req, res) => res.status(404).json({ message: "Route not found." }));

// Central error handler: turns database errors into clean HTTP responses.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: errors[0], errors });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: "Invalid value for " + err.path + "." });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body." });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "Duplicate value." });
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server." });
});

export default app;
