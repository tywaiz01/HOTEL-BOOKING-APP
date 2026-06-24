// import express from "express";
// import { checkAvailabilityAPI, getHotelBookings, stripePayment } from "../Controllers/bookingControllers.js";
// import { createBooking } from "../Controllers/bookingControllers.js";
// import { protect } from "../Middlewares/authMiddleware.js";
// import { getUserBookings } from "../Controllers/bookingControllers.js";

// const bookingRouter = express.Router();

// bookingRouter.post('/check-availability', checkAvailabilityAPI)
// bookingRouter.post('/book', protect , createBooking)
// bookingRouter.get('/user', protect , getUserBookings)
// bookingRouter.get('/hotel', protect , getHotelBookings)


// bookingRouter.post('/stripe-payment', protect , stripePayment)

// export default bookingRouter;

import express from "express";
import { checkAvailabilityAPI, getHotelBookings, stripePayment } from "../Controllers/bookingControllers.js";
import { createBooking } from "../Controllers/bookingControllers.js";
import { protect } from "../Middlewares/authMiddleware.js";
import { getUserBookings } from "../Controllers/bookingControllers.js";
import sendEmail from "../Utils/sendEmail.js";

const bookingRouter = express.Router();

bookingRouter.get('/test-email', async (req, res) => {
    try {
        await sendEmail(
            'babismith01@gmail.com',
            'SwiftStay Test Email',
            '<h1>Brevo API is working!</h1>'
        );

        res.json({
            success: true,
            message: 'Email sent successfully'
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

bookingRouter.post('/check-availability', checkAvailabilityAPI);
bookingRouter.post('/book', protect, createBooking);
bookingRouter.get('/user', protect, getUserBookings);
bookingRouter.get('/hotel', protect, getHotelBookings);
bookingRouter.post('/stripe-payment', protect, stripePayment);

export default bookingRouter;