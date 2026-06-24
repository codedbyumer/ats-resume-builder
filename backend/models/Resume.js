const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, default: "My Resume" },
    personalInfo: {
      name: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      website: String,
      summary: String,
    },
    experience: [
      {
        company: String,
        position: String,
        startDate: String,
        endDate: String,
        current: { type: Boolean, default: false },
        description: String,
        bullets: [String],
      },
    ],
    education: [
      {
        institution: String,
        degree: String,
        field: String,
        startDate: String,
        endDate: String,
        gpa: String,
      },
    ],
    skills: {
      technical: [String],
      soft: [String],
      languages: [String],
      tools: [String],
    },
    projects: [
      {
        name: String,
        description: String,
        techStack: [String],
        github: String,
        live: String,
        bullets: [String],
      },
    ],
    certifications: [
      {
        name: String,
        issuer: String,
        date: String,
        url: String,
      },
    ],
    template: { type: String, default: "modern", enum: ["modern", "classic", "minimal"] },
    atsScore: { type: Number, default: null },
    lastATSCheck: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
