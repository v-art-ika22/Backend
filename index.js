const express = require("express");
const app = express();
const path = require("path");

// ADD THIS PART:
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname,"dummy.html"));
});

app.listen(3000, () => {
    console.log("server running on port 3000");
});