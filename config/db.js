import mongoose from "mongoose";

// Keeps Mongoose 6 behavior and silences the Mongoose 7 deprecation warning.
mongoose.set("strictQuery", true);

mongoose.connection.on("connected", () => console.log("MongoDB connected!"));
mongoose.connection.on("disconnected", () =>
  console.log("MongoDB disconnected!")
);

const connectDB = () => mongoose.connect(process.env.MONGO);

export default connectDB;
