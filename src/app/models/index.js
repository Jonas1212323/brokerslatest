import User from "./User.js";
import Transaction from "./Transaction.js";
import Wallet from "./Wallet.js";
import UserPurchase from "./UserPurchase.js";
import UserMessage from "./UserMessage.js";
import Notification from "./Notification.js";

// Associations

User.hasMany(Transaction, { foreignKey: "userId", as: "transactions" });
Transaction.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasOne(Wallet, { foreignKey: "userId", as: "wallet" });
Wallet.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(UserPurchase, { foreignKey: "userId" });
UserPurchase.belongsTo(User, { foreignKey: "userId" });

User.hasMany(UserMessage, { foreignKey: "userId" });
UserMessage.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Notification, { foreignKey: "userId", as: "notifications" });
Notification.belongsTo(User, { foreignKey: "userId", as: "user" });

export {
  User,
  Transaction,
  Wallet,
  UserPurchase,
  UserMessage,
  Notification
};