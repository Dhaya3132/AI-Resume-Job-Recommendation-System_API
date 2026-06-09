const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/user.route.js");
const authMiddleware = require("./middlewares/auth.middleware.js");
const resumeRoutes = require("./routes/resume.route.js");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/resume", authMiddleware, resumeRoutes);

module.exports = app;