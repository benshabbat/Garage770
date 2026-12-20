import Message from "../models/Message.js";
import User from "../models/User.js";
import { assertFound } from "../utils/error.js";
import { findAllPopulated } from "../utils/query.js";

// Saves the message and adds it to both the sender's and the recipient's list.
const createMessage = async (data) => {
  assertFound(await User.exists({ _id: data.to }), "User");
  const message = await Message.create(data);
  await User.updateMany(
    { _id: { $in: [message.from, message.to] } },
    { $push: { messages: message._id } }
  );
  return message;
};

const markAsRead = async (id) => {
  const message = await Message.findByIdAndUpdate(
    id,
    { $set: { read: true } },
    { new: true }
  );
  return assertFound(message, "Message");
};

const deleteMessage = async (id) => {
  const message = assertFound(await Message.findByIdAndDelete(id), "Message");
  await User.updateMany(
    { _id: { $in: [message.from, message.to] } },
    { $pull: { messages: message._id } }
  );
  return message;
};

// Removes every message the user sent or received, also from the other
// participant's `messages` list.
const deleteMessagesByUser = async (userId) => {
  const messageIds = await Message.distinct("_id", {
    $or: [{ from: userId }, { to: userId }],
  });
  await User.updateMany(
    { messages: { $in: messageIds } },
    { $pull: { messages: { $in: messageIds } } }
  );
  await Message.deleteMany({ _id: { $in: messageIds } });
};

const getParticipantIds = async (id) => {
  const message = await Message.findById(id).select("from to").lean();
  return message ? [message.from, message.to] : [];
};

const getMessage = async (id) =>
  assertFound(await Message.findById(id), "Message");

// Every message the user sent or received.
const getMessagesByUser = (userId) =>
  Message.find({ $or: [{ to: userId }, { from: userId }] })
    .sort({ createdAt: 1 })
    .populate("to")
    .populate("from");

const getMessages = () => Message.find();

const getMessagesByType = (populate) => findAllPopulated(Message, populate);

const messageService = {
  createMessage,
  markAsRead,
  deleteMessage,
  deleteMessagesByUser,
  getMessage,
  getMessagesByUser,
  getMessages,
  getMessagesByType,
  getParticipantIds,
};

export default messageService;
