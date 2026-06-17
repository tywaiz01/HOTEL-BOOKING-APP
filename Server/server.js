import "dotenv/config"; // ← MUST be first

import express from "express"
import cors from "cors";
import { clerkMiddleware , getAuth } from '@clerk/express';

import connectDB from "./Config/db.js";
import clerkWebhooks from "./Controllers/clerkWebhooks.js";
import userRouter from "./Routes/userRoutes.js";
import hotelRouter from "./Routes/hotelRoutes.js";
import connectCloudinary from "./Config/cloudinary.js";
import roomRouter from "./Routes/roomRoutes.js";
import bookingRouter from "./Routes/bookingRoutes.js";
import { stripeWebhook } from "./Controllers/stripeWebhook.js";

connectDB();
connectCloudinary();

const app = express();

app.use(cors({
    origin: ['http://localhost:5173', 'https://swiftstay1.vercel.app'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

// API to listn to Stripe webhooks
app.post('/api/stripe', express.raw({type : "application/json"}), stripeWebhook)

app.use(express.json());

app.use(clerkMiddleware())



app.get("/test-auth", (req, res) => {
    const auth = getAuth(req);

    console.log("🔥 FULL AUTH OBJECT:", auth);

    if (auth.sessionClaims) {
        console.log("🔍 ISSUER (iss):", auth.sessionClaims.iss);
        console.log("🧑 USER ID:", auth.userId);
    }

    res.json({
        auth,
        iss: auth.sessionClaims?.iss,
        userId: auth.userId
    });
});

// app.use((req, res, next) => {
//     console.log("AUTH HEADER:", req.headers.authorization);
//     next();
// });

app.use("/api/clerk", clerkWebhooks);
app.get('/', (req, res) => res.send("API is working!"));
app.use('/api/user', userRouter);
app.use('/api/hotels', hotelRouter);
app.use('/api/rooms', roomRouter);
app.use('/api/bookings', bookingRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// console.log("SECRET:", process.env.CLERK_SECRET_KEY?.slice(0, 20));