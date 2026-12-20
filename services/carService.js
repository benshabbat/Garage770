import Car from "../models/Car.js";
import Service from "../models/Service.js";
import User from "../models/User.js";
import { assertFound } from "../utils/error.js";
import { formatNumberPlate } from "../utils/format.js";
import { findAllPopulated } from "../utils/query.js";

const createCar = async (ownerId, data) => {
  assertFound(await User.exists({ _id: ownerId }), "User");
  const car = await Car.create({
    ...data,
    owner: ownerId,
    numberPlate: formatNumberPlate(data.numberPlate),
  });
  await User.findByIdAndUpdate(ownerId, { $push: { cars: car._id } });
  return car;
};

const updateCar = async (id, data) => {
  const update = { ...data };
  if (data.numberPlate !== undefined) {
    update.numberPlate = formatNumberPlate(data.numberPlate);
  }
  const car = await Car.findByIdAndUpdate(
    id,
    { $set: update },
    { new: true, runValidators: true }
  );
  return assertFound(car, "Car");
};

// Removes the car, its services, and the reference from its owner.
const deleteCar = async (id) => {
  const car = assertFound(await Car.findByIdAndDelete(id), "Car");
  await Service.deleteMany({ car: car._id });
  await User.findByIdAndUpdate(car.owner, { $pull: { cars: car._id } });
  return car;
};

// Removes all of a user's cars and their services. Used when the user is
// deleted, so the user's own `cars` list is left alone.
const deleteCarsByOwner = async (ownerId) => {
  const carIds = await Car.distinct("_id", { owner: ownerId });
  await Service.deleteMany({ car: { $in: carIds } });
  await Car.deleteMany({ owner: ownerId });
};

const getOwnerId = async (id) =>
  (await Car.findById(id).select("owner").lean())?.owner;

const getCar = async (id) =>
  assertFound(await Car.findById(id).populate("services"), "Car");

const getCars = () => Car.find().populate("owner");

const getCarsByType = (populate) => findAllPopulated(Car, populate);

// All cars, or only the given owner's, with their services.
const getCarsWithServices = (ownerId) =>
  Car.find(ownerId ? { owner: ownerId } : {}).populate("services");

const carService = {
  createCar,
  updateCar,
  deleteCar,
  deleteCarsByOwner,
  getCar,
  getCars,
  getCarsByType,
  getCarsWithServices,
  getOwnerId,
};

export default carService;
