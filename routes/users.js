import express from "express";
import {
  createUser,
  updateUser,
  deleteUser,
  getUser,
  getUsers,
  getUsersByType,
} from "../controllers/user.js";
import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getUsers);
router.get("/populate", verifyAdmin, getUsersByType);
router.post("/create", verifyAdmin, createUser);
router.put("/:id", verifyAdmin, updateUser);
router.delete("/:id", verifyAdmin, deleteUser);
router.get("/:id", verifyUser, getUser);

export default router;
