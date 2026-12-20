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
import { inMessage, isSelf } from "../middleware/ownership.js";
import { verifyAdmin } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getMessages);
router.get("/populate", verifyAdmin, getMessagesByType);
router.get("/user/:id", isSelf("id"), getMessageByUser);
router.get("/:id", inMessage("id"), getMessage);
router.post("/to/:to", createMessageToAdmin);
router.post("/:from/:to", createMessage);
// Marks the message as read
router.put("/:idMessage", inMessage("idMessage"), updateMessage);
router.delete("/:id", inMessage("id"), deleteMessage);

export default router;
