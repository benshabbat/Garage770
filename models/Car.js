import mongoose from "mongoose";
const { SchemaTypes } = mongoose;

const CarSchema = new mongoose.Schema(
  {
    owner: {
      type: SchemaTypes.ObjectId,
      ref: "User",
      required: true,
    },
    numberPlate: {
      type: String,
      required: true,
      unique: true,
    },
    km: {
      type: Number,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    services: {
      type: [
        {
          type: SchemaTypes.ObjectId,
          ref: "Service",
        },
      ],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Car", CarSchema);
