const express = require("express");
const router = express.Router();
const { getResumes, getResume, createResume, updateResume, deleteResume } = require("../controllers/resumeController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect); // All resume routes are protected

router.route("/").get(getResumes).post(createResume);
router.route("/:id").get(getResume).put(updateResume).delete(deleteResume);

module.exports = router;
