import messageService from "../services/messageService.js";
import { sendResult } from "../utils/asyncHandler.js";

// POST /:from/:to
export const createMessage = sendResult((req) =>
  messageService.createMessage({
    ...req.body,
    from: req.params.from,
    to: req.params.to,
  })
);
// POST /to/:to, sender comes in the body
export const createMessageToAdmin = sendResult((req) =>
  messageService.createMessage({ ...req.body, to: req.params.to })
);
export const updateMessage = sendResult((req) =>
  messageService.markAsRead(req.params.idMessage)
);
export const deleteMessage = sendResult(async (req) => {
  await messageService.deleteMessage(req.params.id);
  return "The Message has been removed";
});
export const getMessage = sendResult((req) =>
  messageService.getMessage(req.params.id)
);
export const getMessageByUser = sendResult((req) =>
  messageService.getMessagesByUser(req.params.id)
);
export const getMessages = sendResult(() => messageService.getMessages());
export const getMessagesByType = sendResult((req) =>
  messageService.getMessagesByType(req.query.populate)
);
