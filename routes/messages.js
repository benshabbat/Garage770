import express from "express";
import {
  createMessage,
  updateMessage,
  deleteMessage,
  getMessage,
  getMessages,
  getMessagesByType,
  getMessageByUser,
} from "../controllers/message.js";
import { inMessage, isSelf } from "../middleware/ownership.js";
import { verifyAdmin, verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getMessages);
router.get("/populate", verifyAdmin, getMessagesByType);
router.get("/user/:id", isSelf("id"), getMessageByUser);
router.get("/:id", inMessage("id"), getMessage);
// Both send from the logged-in user. :from is kept for existing clients.
router.post("/to/:to", verifyToken, createMessage);
router.post("/:from/:to", verifyToken, createMessage);
// Marks the message as read
router.put("/:idMessage", inMessage("idMessage"), updateMessage);
router.delete("/:id", inMessage("id"), deleteMessage);

export default router;
