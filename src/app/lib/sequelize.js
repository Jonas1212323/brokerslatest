import { Sequelize } from "sequelize";
import mysql2 from "mysql2";

const sequelize =
  global.sequelize ||
  new Sequelize(process.env.DATABASE_URL, {
    dialect: "mysql",
    dialectModule: mysql2,
    logging: false,
    dialectOptions: {
      connectTimeout: 60000,
      // ssl: {
      //   rejectUnauthorized: false,
      // },
    },
  });

if (process.env.NODE_ENV !== "production") global.sequelize = sequelize;

export default sequelize;