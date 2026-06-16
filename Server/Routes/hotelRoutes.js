import express from 'express';
import {protect} from '../Middlewares/authMiddleware.js';
import { registerHotel } from '../Controllers/hotelControllers.js';
import { requireAuth } from '@clerk/express';

const hotelRouter = express.Router();

hotelRouter.post('/' , protect , registerHotel);


// hotelRouter.post('/', requireAuth(), (req, res) => {
//   res.json({ success: true, message: "Authenticated" });
// });

export default hotelRouter;