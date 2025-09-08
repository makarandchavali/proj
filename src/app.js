const express = require('express');
const app = express();

app.use("/test", ( req,res,next) => {
    console.log("hello");
    next();
  res.send("helo");
  
},
  (req,res) =>{
    console.log("hello2");
    res.send("Hii");
  }
);


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});