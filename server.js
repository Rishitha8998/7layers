const express =require('express');
const app= express();
const router=require('./src/routes/userRoute');
const connectToMongoDB=require('./src/config/db');
const dotenv =require('dotenv');

dotenv.config();

app.use(express.json());

app.use('/',router);
app.listen(2000,()=>{
    connectToMongoDB();
    console.log("server is running");
})
