const express = require('express');
const mongodb = require('mongodb');
const crypto = require("crypto");

const app = express();

const port = parseInt(progress.argv[2]);
if(isNaN(port)) {
    console.error("ERROR: port does not equal a number. Please supply a number to proceed");
    return 0;
}


app.use(express.static("./frontend"));
app.use("/", express.static("./frontend/home/"));
app.listen(port, () => {
  console.log();
  console.log(`MQTForms running on ${port}`);
});
