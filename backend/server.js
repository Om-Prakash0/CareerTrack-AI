require("dotenv").config();
const connectDB = require("./config/db");
const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.send("CareerTrack API is Running.");
});
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server Is running");
  });
});
