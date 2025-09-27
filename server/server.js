import express from "express";
import "dotenv/config.js"
import cors from "cors";
import connectDB from "./config/db.js";
import { userRouter } from "./routes/userRoute.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
// initialize express app

const app = express();
// connect database
await connectDB()
const PORT = process.env.PORT  || 3000;

//middleware

app.use(cors());

app.use(express.json());

app.get('/', (req,res)=>res.send("server is running") )
app.use('/api/user',userRouter)
app.use('/api/owner',ownerRouter)
app.use('/api/bookings',bookingRouter)


app.listen(PORT,()=> console.log(`server running on port ${PORT}`))