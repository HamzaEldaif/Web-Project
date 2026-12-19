import "dotenv/config";

// Imported after dotenv so process.env is ready when app.js reads it.
const { default: app } = await import("./app.js");
const { connectDB } = await import("./config/db.js");

const PORT = process.env.PORT || 5000;

await connectDB();
app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
