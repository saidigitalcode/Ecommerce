import app from "./app.js";
import dotenv from "dotenv";
import { initializeDatabase } from "./db/init.js";
dotenv.config();

const PORT = process.env.PORT || 5000;

// Initialize tables before starting the server
initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
