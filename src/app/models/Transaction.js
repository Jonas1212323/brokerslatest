import { DataTypes } from "sequelize";
import sequelize from "../lib/sequelize";
import User from "./User";

const Transaction = sequelize.define(
  "Transaction",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id"
      }
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0.01
      }
    },
    type: {
      type: DataTypes.ENUM("credit", "debit"),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM("pending", "success", "failed",),
      defaultValue: "pending"
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true
    },
    referenceId: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    timestamps: false
  }
);



export default Transaction;