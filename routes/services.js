import express from "express";
import {
  createService,
  updateService,
  deleteService,
  getService,
  getServices,
  getServicesByType,
  getServicesByCar,
  getServicesByUser,
} from "../controllers/service.js";
import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getServices);
router.get("/populate", verifyAdmin, getServicesByType);
router.get("/car/:car", verifyUser, getServicesByCar);
router.get("/user/:user", verifyUser, getServicesByUser);
router.get("/:id", verifyUser, getService);
router.post("/:carId", verifyAdmin, createService);
router.put("/:id", verifyAdmin, updateService);
router.delete("/:id", verifyAdmin, deleteService);

export default router;
