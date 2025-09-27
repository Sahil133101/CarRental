
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

// helper function
export const checkAvailability = async (car, pickupDate, returnDate) => {
  const bookings = await Booking.find({
    car,
    pickupDate: { $lte: returnDate },
    returnDate: { $gte: pickupDate },
  });
  return bookings.length === 0;
};


export const checkAvailabilityOfCar = async (req, res) => {
  try {
    const { location, pickupDate, returnDate } = req.body;

    if (!pickupDate || !returnDate) {
      return res.json({ success: false, message: "Both dates required" });
    }

    const pickup = new Date(pickupDate);
    const ret = new Date(returnDate);

    // Step 1: Find all bookings that **overlap** with requested dates
    const booked = await Booking.find({
      $and: [
        { pickupDate: { $lt: ret } },
        { returnDate: { $gt: pickup } },
      ],
    }).select("car");

    // Step 2: Extract booked car IDs
    const bookedCarIds = booked.map((b) => b.car.toString());

    // Step 3: Find available cars in the location that are not booked
    const availableCars = await Car.find({
      location,
      isAvailable: true,
      _id: { $nin: bookedCarIds }, // exclude booked cars
    });

    res.json({ success: true, availableCars });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// export const createBooking = async (req, res) => {
//   try {
//     const { _id } = req.user;
//     const { car, pickupDate, returnDate } = req.body;

//     const carData = await Car.findById(car);
//     if (!carData) return res.json({ success: false, message: "Car not found" });

//     const picked = new Date(pickupDate);
//     const returned = new Date(returnDate);
//     const noOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24)) || 1;

//     const price = carData.pricePerDay * noOfDays;

//     const booking = await Booking.create({
//       car,
//       owner: carData.owner,
//       user: _id,
//       pickupDate,
//       returnDate,
//       price,
//       status: "pending",
//     });

//     res.json({ success: true, message: "Booking Created", booking });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };
export const createBooking = async (req, res) => {
  try {
    const { _id } = req.user;
    const { car, pickupDate, returnDate } = req.body;

    const carData = await Car.findById(car);
    if (!carData) return res.json({ success: false, message: "Car not found" });

    const picked = new Date(pickupDate);
    const returned = new Date(returnDate);

    // Calculate number of days, minimum 1 day
    let noOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24));
    if (noOfDays <= 0) noOfDays = 1;

    const price = carData.pricePerDay * noOfDays;

    const booking = await Booking.create({
      car,
      owner: carData.owner,
      user: _id,
      pickupDate,
      returnDate,
      price,
      status: "pending",
    });

    res.json({ success: true, message: "Booking Created", booking });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};





// user bookings
export const getUserBooking = async (req, res) => {
  try {
    const { _id } = req.user;
    const bookings = await Booking.find({ user: _id })
      .populate("car")
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};


export const getOwnerBookings = async (req, res) => {
  try {
    const { _id } = req.user;
    const bookings = await Booking.find({ owner: _id }).populate("car");
    res.json({ success: true, bookings });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const changeBookingStatus = async (req, res) => {
  try {
    const { bookingId, status } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.json({ success: false, message: "Booking not found" });

    booking.status = status;
    await booking.save();

    res.json({ success: true, message: "Booking status updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
