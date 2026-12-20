import Car from "../models/Car.js";
import Service from "../models/Service.js";
import { assertFound } from "../utils/error.js";
import { findAllPopulated } from "../utils/query.js";

const createService = async (carId, data) => {
  assertFound(await Car.exists({ _id: carId }), "Car");
  const service = await Service.create({ ...data, car: carId });
  await Car.findByIdAndUpdate(carId, { $push: { services: service._id } });
  return service;
};

const updateService = async (id, data) => {
  const service = await Service.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true }
  );
  return assertFound(service, "Service");
};

// Removes the service and the reference from its car.
const deleteService = async (id) => {
  const service = assertFound(await Service.findByIdAndDelete(id), "Service");
  await Car.findByIdAndUpdate(service.car, { $pull: { services: service._id } });
  return service;
};

// The owner of the car the service belongs to.
const getOwnerId = async (id) => {
  const service = await Service.findById(id)
    .select("car")
    .populate({ path: "car", select: "owner" })
    .lean();
  return service?.car?.owner;
};

const getService = async (id) =>
  assertFound(await Service.findById(id), "Service");

const getServices = () => Service.find().populate("car");

const getServicesByType = (populate) => findAllPopulated(Service, populate);

const getServicesByCar = (carId) => Service.find({ car: carId });

// Services have no owner field: find them through the user's cars.
const getServicesByUser = async (userId) => {
  const carIds = await Car.distinct("_id", { owner: userId });
  return Service.find({ car: { $in: carIds } });
};

const serviceService = {
  createService,
  updateService,
  deleteService,
  getService,
  getServices,
  getServicesByType,
  getServicesByCar,
  getServicesByUser,
  getOwnerId,
};

export default serviceService;
