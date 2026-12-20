import carService from "../services/carService.js";
import { sendResult } from "../utils/asyncHandler.js";

export const createCar = sendResult((req) =>
  carService.createCar(req.params.userId, req.body)
);
export const updateCar = sendResult((req) =>
  carService.updateCar(req.params.id, req.body)
);
export const deleteCar = sendResult(async (req) => {
  await carService.deleteCar(req.params.id);
  return "The Car has been removed";
});
export const getCar = sendResult((req) => carService.getCar(req.params.id));
export const getCars = sendResult(() => carService.getCars());
export const getCarsByType = sendResult((req) =>
  carService.getCarsByType(req.query.populate)
);
export const getCarsWithService = sendResult(() =>
  carService.getCarsWithService()
);
export const getCarsByOwner = sendResult((req) =>
  carService.getCarsByOwner(req.params.user)
);
