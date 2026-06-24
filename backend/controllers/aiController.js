const { checkATSScore, matchJobDescription, improveBullet, generateSummary } = require("../services/groqService");
const Resume = require("../models/Resume");
const pdfParse = require("pdf-parse");

// Helper: convert resume object to plain text for AI
const resumeToText = (resume) => {
  let text = "";

  if (resume.personalInfo) {
    const p = resume.personalInfo;
    text += `NAME: ${p.name}\n`;
    text += `EMAIL: ${p.email} | PHONE: ${p.phone} | LOCATION: ${p.location}\n`;
    if (p.summary) text += `SUMMARY: ${p.summary}\n\n`;
  }

  if (resume.experience?.length) {
    text += "EXPERIENCE:\n";
    resume.experience.forEach((e) => {
      text += `${e.position} at ${e.company} (${e.startDate} - ${e.current ? "Present" : e.endDate})\n`;
      if (e.bullets?.length) e.bullets.forEach((b) => (text += `• ${b}\n`));
    });
    text += "\n";
  }

  if (resume.education?.length) {
    text += "EDUCATION:\n";
    resume.education.forEach((e) => {
      text += `${e.degree} in ${e.field} - ${e.institution} (${e.startDate} - ${e.endDate})\n`;
    });
    text += "\n";
  }

  if (resume.skills) {
    const s = resume.skills;
    if (s.technical?.length) text += `TECHNICAL SKILLS: ${s.technical.join(", ")}\n`;
    if (s.tools?.length) text += `TOOLS: ${s.tools.join(", ")}\n`;
    if (s.languages?.length) text += `LANGUAGES: ${s.languages.join(", ")}\n`;
  }

  if (resume.projects?.length) {
    text += "\nPROJECTS:\n";
    resume.projects.forEach((p) => {
      text += `${p.name}: ${p.description}\nTech: ${p.techStack?.join(", ")}\n`;
      if (p.bullets?.length) p.bullets.forEach((b) => (text += `• ${b}\n`));
    });
  }

  return text;
};

// @desc  Check ATS score for a resume
// @route POST /api/ai/ats-check/:resumeId
const atsCheck = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.resumeId, user: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    const resumeText = resumeToText(resume);
    const result = await checkATSScore(resumeText);

    // Save score to resume
    await Resume.findByIdAndUpdate(resume._id, {
      atsScore: result.score,
      lastATSCheck: new Date(),
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Match resume with job description
// @route POST /api/ai/job-match/:resumeId
const jobMatch = async (req, res) => {
  try {
    const { jobDescription } = req.body;
    if (!jobDescription)
      return res.status(400).json({ message: "Job description is required" });

    const resume = await Resume.findOne({ _id: req.params.resumeId, user: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    const resumeText = resumeToText(resume);
    const result = await matchJobDescription(resumeText, jobDescription);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Improve a single bullet point
// @route POST /api/ai/improve-bullet
const improveBulletPoint = async (req, res) => {
  try {
    const { bullet, jobRole } = req.body;
    if (!bullet) return res.status(400).json({ message: "Bullet point text is required" });

    const improved = await improveBullet(bullet, jobRole);
    res.json({ original: bullet, improved });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Generate professional summary
// @route POST /api/ai/generate-summary
const generateProfessionalSummary = async (req, res) => {
  try {
    const { name, role, skills, experience } = req.body;
    if (!name || !role) return res.status(400).json({ message: "Name and role are required" });

    const summary = await generateSummary(name, role, skills || [], experience || "0");
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Upload and parse PDF resume
// @route POST /api/ai/parse-pdf
const parsePDFResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No PDF file uploaded" });

    const data = await pdfParse(req.file.buffer);
    const text = data.text;

    // Run ATS check on uploaded PDF text
    const atsResult = await checkATSScore(text);

    res.json({ extractedText: text, atsResult });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { atsCheck, jobMatch, improveBulletPoint, generateProfessionalSummary, parsePDFResume };
