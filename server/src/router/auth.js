const express = require("express");
const { User } = require("../model/auth");
const bcrypt = require("bcrypt");
const validator = require("validator");
const { validateLogin, validateSignup } = require("../lib/utils");
const { AuthMiddleware } = require("../middleware/auth");

const authRouter = express.Router();

// ------------------ USER SIGNUP ------------------
authRouter.post("/signup", async (req, res) => {
  try {
    validateSignup(req);
    const { name, email, password, age, gender } = req.body;

    const user = await User.findOne({ email });
    if (user) throw new Error("User already exists with this email");

    const hashpassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashpassword,
      age,
      gender,
      role: "user",
    });

    await newUser.save();
    res.status(201).send({ message: "User created successfully", user: newUser });
  } catch (error) {
    res.status(400).send({ message: "BAD REQUEST", error: error.message });
  }
});

// ------------------ USER LOGIN ------------------
authRouter.post("/login", async (req, res) => {
  try {
    validateLogin(req);
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) throw new Error("Invalid email or password");

    const isPasswordMatch = await user.validatePassword(password);
    if (!isPasswordMatch) throw new Error("Invalid email or password");

    const token = await user.getJwt();

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      expires: new Date(Date.now() + 24 * 3600000),
    });

    res.status(200).json({
      message: "User logged in successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(400).json({ message: "Bad Request", error: error.message });
  }
});

// ------------------ ADMIN LOGIN ------------------
authRouter.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) throw new Error("Invalid email or password");

    const isPasswordMatch = await user.validatePassword(password);
    if (!isPasswordMatch) throw new Error("Invalid email or password");

    // Only allow superadmin email
    if (email !== "superadmin@bazaar.com") {
      return res.status(403).json({ message: "You are not the superadmin!" });
    }

    const token = await user.getJwt();

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      expires: new Date(Date.now() + 24 * 3600000),
    });

    res.status(200).json({ message: "Admin logged in successfully", data: user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ------------------ LOGOUT ------------------
authRouter.post("/logout", (req, res) => {
  try {
    res.cookie("token", null, { expires: new Date(0), httpOnly: true });
    res.json({ message: "Logout Successfully!" });
  } catch (error) {
    res.status(400).json({ message: "Bad Request", error: error.message });
  }
});

// ------------------ GET CURRENT USER ------------------
authRouter.get("/getUser", AuthMiddleware, async (req, res) => {
  try {
    const user = req.user;
    res.status(200).json({ message: "User fetched successfully", user });
  } catch (error) {
    res.status(400).json({ message: "Bad Request", error: error.message });
  }
});

// ------------------ SUPERADMIN USER CRUD ------------------
// Fetch all users
authRouter.get("/admin/users", AuthMiddleware, async (req, res) => {
  try {
    if (!req.user || req.user.email !== "superadmin@bazaar.com") {
      return res.status(403).json({ message: "Not authorized" });
    }
    const users = await User.find({ email: { $ne: "superadmin@bazaar.com" } });
    res.status(200).json({ users });
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});



authRouter.post("/admin/users", AuthMiddleware, async (req, res) => {
  try {
    if (req.user.email !== "superadmin@bazaar.com") {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { name, email, password, age, gender } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password required" });
    }

    if (!validator.isStrongPassword(password)) {
      return res.status(400).json({ message: "Weak password" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashPassword,
      age,
      gender: "other"
    });

    await newUser.save();

    res.status(201).json({ user: newUser });
  } catch (err) {
    console.error("ADD USER ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});


// Update user
authRouter.patch("/admin/users/:id", AuthMiddleware, async (req, res) => {
  try {
    if (!req.user || req.user.email !== "superadmin@bazaar.com") {
      return res.status(403).json({ message: "Not authorized" });
    }
    const { name, email, role } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role },
      { new: true }
    );
    res.status(200).json({ user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Error updating user", error: err.message });
  }
});

// Delete user
authRouter.delete("/admin/users/:id", AuthMiddleware, async (req, res) => {
  try {
    if (!req.user || req.user.email !== "superadmin@bazaar.com") {
      return res.status(403).json({ message: "Not authorized" });
    }
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user", error: err.message });
  }
});

module.exports = {
  authRouter,
};
