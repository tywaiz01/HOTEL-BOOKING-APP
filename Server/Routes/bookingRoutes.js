import express from "express";
import { checkAvailabilityAPI, getHotelBookings, stripePayment } from "../Controllers/bookingControllers.js";
import { createBooking } from "../Controllers/bookingControllers.js";
import { protect } from "../Middlewares/authMiddleware.js";
import { getUserBookings } from "../Controllers/bookingControllers.js";

const bookingRouter = express.Router();

bookingRouter.post('/check-availability', checkAvailabilityAPI)
bookingRouter.post('/book', protect , createBooking)
bookingRouter.get('/user', protect , getUserBookings)
bookingRouter.get('/hotel', protect , getHotelBookings)


bookingRouter.post('/stripe-payment', protect , stripePayment)

export default bookingRouter;