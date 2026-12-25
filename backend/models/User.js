const mongoose = require("mongoose");
const list = [{ type: String, trim: true }];
module.exports = mongoose.model("User", new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  education: String, customEducation: String, degree: String, customDegree: String,
  branch: String, customBranch: String, college: String, customCollege: String,
  graduationYear: Number,
  skills: list, preferredRoles: list, preferredLocations: list, preferredJobType: String,
  saved: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }]
}, { timestamps: true }));
