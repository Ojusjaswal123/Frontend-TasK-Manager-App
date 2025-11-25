// server.js
import dotenv from "dotenv";
dotenv.config({ path: "./config/config.env" });

import app from "./app.js";
import connectDB from "./database/db.js";

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on PORT ${PORT}`);
});
