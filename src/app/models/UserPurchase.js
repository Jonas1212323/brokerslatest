// models/UserPurchase.js
import { DataTypes } from "sequelize";
import sequelize from "../lib/sequelize";

const UserPurchase = sequelize.define(
  "UserPurchase",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    itemType: {
      type: DataTypes.STRING,
      allowNull: false
    },
    itemId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    description: {
      type: DataTypes.STRING
    },
    startDate: {
      type: DataTypes.DATE
    },
    endDate: {
      type: DataTypes.DATE
    },
    status: {
      type: DataTypes.ENUM("active", "expired", "completed"),
      defaultValue: "completed"
    }
  },
  {
    tableName: "userpurchases", // ✅ THIS IS THE FIX
    timestamps: true
  }
);

export default UserPurchase;