const express = require("express");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoutes");
const roleRoutes = require("./routes/roleRoutes");

const app = express();
app.use(express.json());

// 🔥 KẾT NỐI MONGODB DOCKER
mongoose
  .connect("mongodb://admin:123456@localhost:27017/baitapnam?authSource=admin")
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// ROUTES
app.use("/users", userRoutes);
app.use("/roles", roleRoutes);

// SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
