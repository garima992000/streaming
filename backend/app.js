import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import BlogRoutes from './routers/BlogRoutes.js';
import AuthRoutes from './routers/AuthRoutes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import fs, { write } from 'fs';
const app=express();
app.use(cors({
    origin:"http://localhost:5174",
    credentials: true
}))
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use('/blog',BlogRoutes,AuthRoutes);

// const readStream=fs.createReadStream('example.txt','utf8');
// readStream.on('data',(chunk)=>{
//     console.log('Received Chunk');
//     console.log(chunk);
// })

// readStream.on('end',()=>{
//     console.log("finished")
// })

// const writeStream=fs.createWriteStream('copy.txt');

// writeStream.write('HEllo garima\n');
// writeStream.write('How are you\n ');
// writeStream.on('finish',()=>{
//     console.log("finished writing stream");
// })
// readStream.pipe(writeStream);


export default app;