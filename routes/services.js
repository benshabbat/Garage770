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
import { isSelf, ownsCar, ownsService } from "../middleware/ownership.js";
import { verifyAdmin } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getServices);
router.get("/populate", verifyAdmin, getServicesByType);
router.get("/car/:car", ownsCar("car"), getServicesByCar);
router.get("/user/:user", isSelf("user"), getServicesByUser);
router.get("/:id", ownsService("id"), getService);
router.post("/:carId", verifyAdmin, createService);
router.put("/:id", verifyAdmin, updateService);
router.delete("/:id", verifyAdmin, deleteService);

export default router;
