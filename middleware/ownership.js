// Who may access what: each middleware resolves the owner of the resource
// named in the URL and lets through only that user (or an admin).
import carService from "../services/carService.js";
import messageService from "../services/messageService.js";
import serviceService from "../services/serviceService.js";
import { verifyOwner } from "../utils/verifyToken.js";

// The URL parameter is the user's own id.
export const isSelf = (param) => verifyOwner((req) => req.params[param]);

// The URL parameter is a car the user owns.
export const ownsCar = (param) =>
  verifyOwner((req) => carService.getOwnerId(req.params[param]));

// The URL parameter is a service on a car the user owns.
export const ownsService = (param) =>
  verifyOwner((req) => serviceService.getOwnerId(req.params[param]));

// The URL parameter is a message the user sent or received.
export const inMessage = (param) =>
  verifyOwner((req) => messageService.getParticipantIds(req.params[param]));
