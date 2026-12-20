import serviceService from "../services/serviceService.js";
import { sendResult } from "../utils/asyncHandler.js";

export const createService = sendResult((req) =>
  serviceService.createService(req.params.carId, req.body)
);
export const updateService = sendResult((req) =>
  serviceService.updateService(req.params.id, req.body)
);
export const deleteService = sendResult(async (req) => {
  await serviceService.deleteService(req.params.id);
  return "The Service has been removed";
});
export const getService = sendResult((req) =>
  serviceService.getService(req.params.id)
);
export const getServices = sendResult(() => serviceService.getServices());
export const getServicesByType = sendResult((req) =>
  serviceService.getServicesByType(req.query.populate)
);
export const getServicesByCar = sendResult((req) =>
  serviceService.getServicesByCar(req.params.car)
);
export const getServicesByUser = sendResult((req) =>
  serviceService.getServicesByUser(req.params.user)
);
