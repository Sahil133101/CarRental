
import imagekit from "../config/imagekit.js";
import UserModel from "../models/UserModel.js";
import fs from "fs";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";


// Change role to owner
export const changeRoleToOwner = async (req, res) => {
  try {
    const { _id } = req.user; // req.user is set by protect middleware
    await UserModel.findByIdAndUpdate(_id, { role: "owner" });

    res.json({ success: true, message: "Now you can list cars" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: "Something went wrong" });
  }
};

// API to List Car
export const addCar = async (req, res) => {
  try {
    const { _id } = req.user;
    let car = JSON.parse(req.body.carData);
    const imageFile = req.file;

    // Upload image to ImageKit
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/cars",
    });

    // Generate optimized image URL using ImageKit transformations
    const imageURL = imagekit.url({
      path: response.filePath,
      transformation: [
        { width: "1280" }, // Resize width
        { quality: "auto" }, // Auto compression
        { format: "webp" }, // Convert to modern format
      ],
    });

    // Save car in DB
    const image =  imageURL;
    await Car.create({ ...car, owner: _id, image: imageURL });

    res.json({ success: true, message: "Car Added" });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

// API to list owner car


export const getoOwnerCar = async(req,res)=>{
  try {
    const {_id} = req.user;
    const cars = await Car.find({owner:_id})
    res.json({success:true, cars})
    
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
    
  }
}


export const toggleCarAvailability = async (req, res) => {
  try {
    const { _id } = req.user; // owner id
    const { carId } = req.body;

    // ✅ Use findById
    const car = await Car.findById(carId);

    if (!car) {
      return res.json({ success: false, message: "Car not found" });
    }

    // ✅ Check if car belongs to current owner
    if (car.owner.toString() !== _id.toString()) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    // ✅ Toggle availability
    car.isAvaliable = !car.isAvaliable; // keep property name consistent
    await car.save();

    res.json({ success: true, message: "Availability Toggled", car });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Api to delete car
export const deleteCar = async(req,res)=>{
  try {
    const {_id} = req.user;
    const {carId} = req.body;
    const car = await Car.find(carId)
    // checking is car belong to user

    if(car.owner.toString() !== _id.toString()){
      return res.json({success:false, message: "Unauthorized"});
    }
    car.owner = null
    car.isAvailable = false;
    await car.save()
    res.json({success:true,  message:"car removed"})
    
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
    
  }

}


// export const getDashboardData = async (req, res) => {
//   try {
//     const { _id, role } = req.user;

//     if (role !== "owner") {
//       return res.json({ success: false, message: "Unauthorized" });
//     }

//     const cars = await Car.find({ owner: _id });
//     const bookings = await Booking.find({ owner: _id })
//       .populate("car")
//       .sort({ createdAt: -1 }); // fixed sorting

//     const pendingBookings = await Booking.find({ owner: _id, status: "pending" });
//     const completedBookings = await Booking.find({ owner: _id, status: "confirmed" });

//     const monthlyRevenue = bookings
//       .filter((booking) => booking.status === "confirmed")
//       .reduce((acc, booking) => acc + booking.price, 0);

//     const dashboardData = {
//       totalCars: cars.length,
//       totalBookings: bookings.length,
//       pendingBookings: pendingBookings.length,
//       completedBookings: completedBookings.length,
//       recentBookings: bookings.slice(0, 3),
//       monthlyRevenue,
//     };

//     res.json({ success: true, dashboardData });
//   } catch (error) {
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// };
export const getDashboardData = async (req, res) => {
  try {
    const { _id, role } = req.user;

    if (role !== "owner") {
      return res.json({ success: false, message: "Unauthorized" });
    }

    const cars = await Car.find({ owner: _id });
    const bookings = await Booking.find({ owner: _id })
      .populate("car")
      .sort({ createdAt: -1 });

    const pendingBookings = bookings.filter(b => b.status === "pending");
    const completedBookings = bookings.filter(b => b.status === "confirmed");

    const monthlyRevenue = bookings
      .filter(b => b.status === "confirmed")
      .reduce((acc, b) => acc + b.price, 0);

    const dashboardData = {
      totalCars: cars.length,
      totalBookings: bookings.length,
      pendingBookings: pendingBookings.length,
      completedBookings: completedBookings.length,
      recentBookings: bookings.slice(0, 3),
      monthlyRevenue,
    };

    res.json({ success: true, dashboardData });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

// API TO update user image
// API TO update user image
export const updateUserImage = async (req, res) => {
  try {
    const { _id } = req.user; // Logged-in user from middleware
    const imageFile = req.file;

    if (!imageFile) {
      return res.json({ success: false, message: "No image uploaded" });
    }

    // Read the uploaded file
    const fileBuffer = fs.readFileSync(imageFile.path);

    // Upload to ImageKit
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/users",
    });

    // Generate optimized image URL
    const imageURL = imagekit.url({
      path: response.filePath,
      transformation: [
        { width: "400" }, // resize
        { height: "400" },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    // Update user in DB
    await UserModel.findByIdAndUpdate(_id, { image: imageURL });

    res.json({
      success: true,
      message: "Profile image updated successfully",
      image: imageURL,
    });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
