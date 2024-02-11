import devBundle from "./devBundle";
import { connectToDatabase } from "./services/database.service";
import app from "./express";
import "dotenv/config";

const port = process.env.PORT || 8080;
app
  .listen(port, () => {
    console.log("Server started on port %s.", port);
  })
  .on("error", (error) => {
    console.log("Error happened: ", error.message);
  });

connectToDatabase();
