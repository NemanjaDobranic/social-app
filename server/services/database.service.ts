import "dotenv/config";
import { connect, connection } from "mongoose";

const connectToDatabase = async () => {
  const url = process.env.DB_CONN_STRING || "mongodb://127.0.0.1:27017";

  try {
    await connect(url, { dbName: process.env.DB_NAME });
    console.log("Connected successfully to mongodb server");
  } catch (error) {
    console.log("An error occurred while connecting to the database.");
  }
};

export { connectToDatabase };
