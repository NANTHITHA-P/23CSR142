const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
app.use(cors());
app.use(express.json());

app.post("/login/:id",async(req,res) => {
    const id = req.params.id;
    if(id){
    res.json({
        "message":"login successfully"
    })
   }
   else{
    res.json({
        "message":"login failed"
    })
   }
})
app.post("/sendResults/:id",async(req,res) => {
    const id = req.params.id;
    if(id){
    res.json({
        "message":"Results Published"
    })
   }
   else{
    res.json({
        "message":"Failed to send result"
    })
   }
})
app.post("/placement/:id",async(req,res) => {
    const id = req.params.id;
    if(id){
    res.json({
        "message":"New drive arrived"
    })
   }
   else{
    res.json({
        "message":"Failed to fetch new drive"
    })
   }
})
app.listen(5000);
console.log("Server running");