
import express from "express";
import {
  changeBookingStatus,
  checkAvailabilityOfCar,
  createBooking,
  getOwnerBookings,
  getUserBooking,
} from "../controllers/bookingController.js";
import { protect } from "../middleware/auth.js";

const bookingRouter = express.Router();

// Check car availability
bookingRouter.post("/check-availability", checkAvailabilityOfCar);

// Create booking
bookingRouter.post("/create", protect, createBooking);

// Get user bookings
bookingRouter.get("/user", protect, getUserBooking);

// Get owner bookings
bookingRouter.get("/owner", protect, getOwnerBookings);

// Change booking status
bookingRouter.post("/owner/change-status", protect, changeBookingStatus);

export default bookingRouter;
