import mongoose from "mongoose";

mongoose.connect('mongodb+srv://admin:admin123@cluster0.h9fzijr.mongodb.net/revision?appName=Cluster0')
.then(()=>{console.log('MONGODB CONNECTED')})
.catch((err)=>{console.log(err)});