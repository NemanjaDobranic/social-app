import { MongoClient } from "mongodb";
import "dotenv/config";

const connectToDatabase = async () => {
  const url = process.env.DB_CONN_STRING || "mongodb://127.0.0.1:27017";
  const client = new MongoClient(url);
  try {
    await client.connect();
    client.db(process.env.DB_NAME || "local");
    console.log("Connected successfully to mongodb server");
    //client.close();
  } catch (error) {
    console.log("An error occurred while connecting to the database.");
  }
};

export { connectToDatabase };
