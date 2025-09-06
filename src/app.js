const express = require('express');
const app = express();

app.get("/user", (req,res) => {
    res.send("user");
});

app.post("/user", (req,res) => {
    res.send("post user");
});

app.delete("/user",(req,res) =>{
    res.send("delete user");
});

app.patch("/user", (req,res) =>{
    res.send("patch user");
});


app.use("/hello", ( req,res) => {
  res.send("helllo");
});

app.use("/test", ( req,res) => {
  res.send("helo");
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});