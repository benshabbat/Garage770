import express from "express";
import {
  createCar,
  updateCar,
  deleteCar,
  getCar,
  getCars,
  getCarsByType,
  getCarsWithService,
  getCarsByOwner,
} from "../controllers/car.js";
import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getCars);
router.get("/service", verifyUser, getCarsWithService);
router.get("/populate", verifyAdmin, getCarsByType);
router.get("/user/:user", verifyUser, getCarsByOwner);
router.post("/:userId", verifyAdmin, createCar);
router.put("/:id", verifyAdmin, updateCar);
// :userId is kept for existing clients; the owner is read from the car itself.
router.delete("/:id/:userId", verifyAdmin, deleteCar);
router.get("/:id", verifyUser, getCar);

export default router;
