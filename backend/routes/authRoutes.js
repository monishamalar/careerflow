const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

const token = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (![name, email, password].every((v) => typeof v === "string" && v.trim()) || password.length < 8)
    return res.status(400).json({ message: "Name, email and a password of 8+ characters are required." });
  try {
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    res.status(201).json({ token: token(user) });
  } catch (e) {
    res.status(e.code === 11000 ? 409 : 500).json({ message: e.code === 11000 ? "Email already registered." : "Registration failed." });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string")
    return res.status(400).json({ message: "Email and password are required." });
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: "Invalid email or password." });
  res.json({ token: token(user) });
});

router.get("/me", auth, async (req, res) => res.json(await User.findById(req.userId)));

router.put("/me", auth, async (req, res) => {
  const allowed = ["name", "education", "customEducation", "degree", "customDegree",
    "branch", "customBranch", "college", "customCollege", "graduationYear",
    "skills", "preferredRoles", "preferredLocations", "preferredJobType"];
  const update = Object.fromEntries(allowed.filter((k) => k in (req.body || {})).map((k) => [k, req.body[k]]));
  res.json(await User.findByIdAndUpdate(req.userId, update, { returnDocument: "after", runValidators: true }));
});
module.exports = router;
