import express from "express";
import {
  createMessage,
  createMessageToAdmin,
  updateMessage,
  deleteMessage,
  getMessage,
  getMessages,
  getMessagesByType,
  getMessageByUser,
} from "../controllers/message.js";
import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getMessages);
router.get("/populate", verifyAdmin, getMessagesByType);
router.get("/user/:id", verifyUser, getMessageByUser);
router.get("/:id", verifyUser, getMessage);
router.post("/to/:to", createMessageToAdmin);
router.post("/:from/:to", createMessage);
// Marks the message as read
router.put("/:idMessage", verifyUser, updateMessage);
router.delete("/:id", verifyUser, deleteMessage);

export default router;
