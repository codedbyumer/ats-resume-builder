const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  atsCheck,
  jobMatch,
  improveBulletPoint,
  generateProfessionalSummary,
  parsePDFResume,
} = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.use(protect);

router.post("/ats-check/:resumeId", atsCheck);
router.post("/job-match/:resumeId", jobMatch);
router.post("/improve-bullet", improveBulletPoint);
router.post("/generate-summary", generateProfessionalSummary);
router.post("/parse-pdf", upload.single("resume"), parsePDFResume);

module.exports = router;
