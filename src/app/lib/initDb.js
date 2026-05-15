import sequelize from "./sequelize";
import "../models"; // ✅ load everything (this is the fix)

export async function initDb() {
  try {
    await sequelize.authenticate();
    console.log("Connection established");

    await sequelize.sync(); // dev only
    console.log("Tables synced");

  } catch (err) {
    console.error("DB init error:", err);
  }
}