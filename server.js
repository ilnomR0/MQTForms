const express = require('express');
const crypto = require("crypto");

const app = express();
const port = "4333";

app.use(express.static("./frontend"));
app.use("/", express.static("./frontend/home/"));
app.listen(port, () => {
  console.log();
  console.log(`MQTForms running on ${port}`);
});
