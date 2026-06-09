const router = require('express').Router();

const resumeController = require("../controllers/resume.controller.js");
const multer = require("../config/multer.js");

router.post("/upload", multer.single("resume"), resumeController?.uploadResume);

module.exports = router;