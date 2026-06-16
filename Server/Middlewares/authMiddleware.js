import { verifyToken } from '@clerk/backend';
import User from "../Models/User.js";

export const protect = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.json({ success: false, message: "Unauthorized - no token" });
        }

        console.log("Verifying token:", token.slice(0, 20));

        const payload = await verifyToken(token, {
            secretKey: process.env.CLERK_SECRET_KEY,
        });

        console.log("Payload:", payload);

        const userId = payload.sub;

        if (!userId) {
            return res.json({ success: false, message: "Unauthorized - no userId" });
        }

        const user = await User.findById(userId);
        console.log("userId:", userId);
        console.log("user found:", user);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.log("❌ verifyToken error:", error.message); // 👈 key log
        res.json({ success: false, message: "Unauthorized" });
    }
};