import express from "express";

//import routers 
import authRouter from './routes/auth.routes.js'




const app = express();





// using routes 
app.use('/api/auth', authRouter)

export default app;