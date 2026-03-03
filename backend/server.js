import app from './app.js';
import './config/db.js';
const PORT=process.env.PORT||3001;

app.listen(PORT,()=>{console.log(`SERVER CONNECTED TO PORT: ${PORT}`)})