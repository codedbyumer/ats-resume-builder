const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Helper: safely parse JSON from LLM response
const safeParseJSON = (text) => {
  try {
    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (e) {
    throw new Error("AI returned invalid response. Please try again.");
  }
};

// 1. ATS Score Checker
const checkATSScore = async (resumeText) => {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: `You are an expert ATS (Applicant Tracking System) analyzer.
Analyze this resume and return ONLY a valid JSON object with NO extra text:
{
  "score": <number 0-100>,
  "missingKeywords": ["keyword1", "keyword2"],
  "formattingIssues": ["issue1", "issue2"],
  "missingActionVerbs": ["verb1", "verb2"],
  "improvements": ["improvement1", "improvement2"],
  "strengths": ["strength1", "strength2"],
  "summary": "<2 sentence overall assessment>"
}

Resume:
${resumeText}`,
      },
    ],
    temperature: 0.3,
  });

  return safeParseJSON(response.choices[0].message.content);
};

// 2. Job Description Matcher
const matchJobDescription = async (resumeText, jobDescription) => {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: `You are a professional resume-to-job matcher.
Compare this resume with the job description.
Return ONLY a valid JSON object with NO extra text:
{
  "matchPercentage": <number 0-100>,
  "missingKeywords": ["keyword1", "keyword2"],
  "strongPoints": ["point1", "point2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "rewrittenBullets": ["improved bullet1", "improved bullet2"],
  "summary": "<2 sentence overall assessment>"
}

Resume:
${resumeText}

Job Description:
${jobDescription}`,
      },
    ],
    temperature: 0.3,
  });

  return safeParseJSON(response.choices[0].message.content);
};

// 3. Bullet Point Improver
const improveBullet = async (bullet, jobRole = "") => {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: `You are a professional resume writer.
Improve this resume bullet point to be powerful, ATS-friendly, and metrics-driven.
${jobRole ? `Target role: ${jobRole}` : ""}
Return ONLY the improved bullet point text, nothing else. No quotes, no explanation.

Original: ${bullet}`,
      },
    ],
    temperature: 0.5,
  });

  return response.choices[0].message.content.trim();
};

// 4. Generate Resume Summary
const generateSummary = async (name, role, skills, experience) => {
  const response = await groq.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [
      {
        role: "user",
        content: `Write a professional resume summary (3-4 sentences) for:
Name: ${name}
Target Role: ${role}
Key Skills: ${skills.join(", ")}
Years of Experience: ${experience}

Return ONLY the summary text, nothing else.`,
      },
    ],
    temperature: 0.6,
  });

  return response.choices[0].message.content.trim();
};

module.exports = { checkATSScore, matchJobDescription, improveBullet, generateSummary };
