import { Sequelize } from "sequelize";
import "dotenv/config";

const db = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "",
  {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3307,
    dialect: "mysql",
    logging: false,
  },
);

export default db;
