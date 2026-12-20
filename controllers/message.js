import messageService from "../services/messageService.js";
import { sendResult } from "../utils/asyncHandler.js";

// The sender is always the logged-in user, whatever the URL or body says,
// and only the content fields are taken from the body.
export const createMessage = sendResult((req) =>
  messageService.createMessage({
    title: req.body.title,
    description: req.body.description,
    from: req.user.id,
    to: req.params.to,
  })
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
