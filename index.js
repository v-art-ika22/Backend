const express = require("express");
const app = express();
const path = require("path");

// ADD THIS PART:
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname,"dummy.html"));
});
app.post("/items",(req,res)=>{
    res.send("got a post request");
});
app.put("/items/:id",(req,res)=>{
    res.send("got a put request");
});
app.delete("/items/:id",(req,res)=>{
    res.send("got a delete request");
});

app.listen(3000, () => {
    console.log("server running on port 3000");
});