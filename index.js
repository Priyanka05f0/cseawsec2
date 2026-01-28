const express = require('express');
const app = express();
app.get("/",(req,res)=>{
    res.send("Welcome  to the cse aws ec2 homepage");
});
app.listen(4000, ()=> {
 console.log("Server runtime successfull");
});