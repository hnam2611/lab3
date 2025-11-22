const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

router.post("/", async (request, response) => {
    const { first, last, location, description, occupation } = request.body;
    const newUser = new User({ first, last, location, description, occupation });
    const savedUser = await newUser.save();
    response.status(201).json(savedUser);
});

router.get("/list", async (request, response) => {
  try {
    const users = await User.find(); 
    response.status(200).json(users);
  } catch (err) {
    console.error(err);
    response.status(400).json({ error: "Cannot fetch users" });
  }
});
router.get("/:id", async (request, response) => {
  try {
    const users = await User.findById(request.params.id); 
    response.status(200).json(users);
  } catch (err) {
    console.error(err);
    response.status(400).json({ error: "Cannot fetch users" });
  }
});

module.exports = router;