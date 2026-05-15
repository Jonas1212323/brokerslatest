// models/Wallet.js
import { DataTypes } from "sequelize";
import sequelize from "../lib/sequelize";
import User from "./User";

const Wallet = sequelize.define(
  "Wallet",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true, // ensures 1 wallet per user
    },
    balance: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    currency: { type: DataTypes.STRING, defaultValue: "USD" },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  { timestamps: false }
);
// Association
export default Wallet;