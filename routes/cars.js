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
import { isSelf, ownsCar } from "../middleware/ownership.js";
import { verifyAdmin, verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getCars);
router.get("/service", verifyToken, getCarsWithService);
router.get("/populate", verifyAdmin, getCarsByType);
router.get("/user/:user", isSelf("user"), getCarsByOwner);
router.post("/:userId", verifyAdmin, createCar);
router.put("/:id", verifyAdmin, updateCar);
// :userId is kept for existing clients; the owner is read from the car itself.
router.delete("/:id/:userId", verifyAdmin, deleteCar);
router.get("/:id", ownsCar("id"), getCar);

export default router;
