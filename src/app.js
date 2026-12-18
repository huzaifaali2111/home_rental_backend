import express from "express";

//import routers 
import authRouter from './routes/auth.routes.js'




const app = express();
app.use(express.json())







// using routes 
app.use('/api/auth',  authRouter)

export default app;