
import express from "express";
import { protect } from "../middleware/auth.js";
import { changeRoleToOwner, addCar, getoOwnerCar, toggleCarAvailability, deleteCar, getDashboardData, updateUserImage } from "../controllers/ownerController.js"; // ✅ add addCar
import upload from "../middleware/multer.js";

const ownerRouter = express.Router();

ownerRouter.post("/change-role", protect, changeRoleToOwner);
ownerRouter.post("/add-car", protect, upload.single("image"), addCar); // ✅ reordered: protect first
ownerRouter.get("/cars",protect,getoOwnerCar);
ownerRouter.post("/toggle-car",protect,toggleCarAvailability);
ownerRouter.post("/delete-car",protect,deleteCar)
ownerRouter.get("/dashboard",protect,getDashboardData)
ownerRouter.post("/update-image", upload.single("image"),protect, updateUserImage)
export default ownerRouter;
