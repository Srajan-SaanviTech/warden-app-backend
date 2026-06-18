import mongoose from "mongoose";

const schoolSchema = new mongoose.Schema({
  schoolId: String,
  licenseNumber: String,
  name: String,
  district: String,
}, { strict: false });

export default mongoose.model("School", schoolSchema);
