// Usage: node migrate.js you@example.com  (assigns ownerless applications to that account)
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Application = require("./models/Application");
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const user = await User.findOne({ email: (process.argv[2] || "").toLowerCase() });
  if (!user) console.log("Register that email first.");
  else {
    await Application.collection.dropIndex("companyName_1_jobRole_1").catch(() => {});
    const r = await Application.updateMany({ user: { $exists: false } }, { user: user._id });
    console.log(`Assigned ${r.modifiedCount} applications.`);
  }
  await mongoose.disconnect();
})();
