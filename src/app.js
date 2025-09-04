const express = require('express');
const app = express();


app.use("/hello", ( req,res) => {
  res.send("helllo");
});

app.use("/test", ( req,res) => {
  res.send("helo");
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});