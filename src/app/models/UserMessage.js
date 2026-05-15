import { DataTypes } from "sequelize";
import User from "./User";
import sequelize from "../lib/sequelize"; // Your existing connection file

const UserMessage = sequelize.define("UserMessage", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  message: { // Renamed to message as per your request
    type: DataTypes.TEXT,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  }
}, {
  tableName: 'user_messages',
  timestamps: true, // Keeps track of when messages are sent
});

export default UserMessage;