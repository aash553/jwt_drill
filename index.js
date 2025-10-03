require("dotenv").config();
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json()); // enables to parse the incoming data from the user to the server

const userRoutes = require('./routes/user')
const login = require('./routes/auth')
const profile = require('./routes/profile')

app.use("/api/user" , userRoutes)
app.use("/api/login" , login)
app.use("/api/profile" , profile)

app.get('/' ,(req,res)=>{
    res.send("api is running ...")
});

app.listen(3000,() => console.log('server is running in port 3000'));

mongoose.connect("mongodb://127.0.0.1:27017/jwtdrill")
    .then(()=> console.log("MongoDB connected"))
    .catch(err => console.log(err));