import express from "express";
import devBundle from "./devBundle";
import { connectToDatabase } from "./services/database.service";

const app = express();
//comment out before building for production
devBundle.compile(app);

app.get("/", (_, res) => {
  res.sendFile("index.html", { root: "client/public" });
});

const port = process.env.PORT || 7000;
app
  .listen(port, () => {
    console.log("Server started on port %s.", port);
  })
  .on("error", (error) => {
    console.log("Error happened: ", error.message);
  });

connectToDatabase();
