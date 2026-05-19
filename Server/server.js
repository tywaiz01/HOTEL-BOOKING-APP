import express from "express"
import "dotenv/config";
import cors from "cors";

import connectDB from "./Config/db.js";
import { clerkMiddleware } from '@clerk/express'
import clerkWebhooks from "./Controllers/clerkWebhooks.js";

connectDB();

const app = express();
app.use(cors())

// middlewares
app.use(express.json())
app.use(clerkMiddleware())

// API to listen to webhooks from clerk
app.use("/api/clerk", clerkWebhooks)
app.get('/', (req,res)=>res.send("API is working!"))

const PORT = process.env.PORT || 3000;
// this is the space that is required to give the clerk value

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})