import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { resumeAPI, aiAPI } from "../utils/api";
import { Save, Eye, Download, BarChart2, ArrowLeft, Plus, Trash2, Sparkles, ChevronRight, ChevronLeft } from "lucide-react";
import ResumePreview from "../components/resume/ResumePreview";
import { exportToPDF } from "../utils/pdfExport";

const STEPS = ["Personal", "Experience", "Education", "Skills", "Projects", "Certifications"];

const ResumeBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [improvingBullet, setImprovingBullet] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (id) fetchResume();
  }, [id]);

  const fetchResume = async () => {
    try {
      const { data } = await resumeAPI.getOne(id);
      setResume(data);
    } catch (err) {
      navigate("/dashboard");
    }
  };

  const save = async (updatedResume = resume) => {
    if (!updatedResume) return;
    setSaving(true);
    try {
      await resumeAPI.update(id, updatedResume);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const update = (field, value) => {
    const updated = { ...resume, [field]: value };
    setResume(updated);
  };

  const updatePersonal = (field, value) => {
    update("personalInfo", { ...resume.personalInfo, [field]: value });
  };

  const improveBulletAI = async (sectionType, sectionIdx, bulletIdx, text) => {
    const key = `${sectionType}-${sectionIdx}-${bulletIdx}`;
    setImprovingBullet(key);
    try {
      const { data } = await aiAPI.improveBullet(text, resume.personalInfo?.name || "");
      const newResume = { ...resume };
      newResume[sectionType][sectionIdx].bullets[bulletIdx] = data.improved;
      setResume(newResume);
    } catch (err) {
      alert("AI improvement failed. Try again.");
    } finally {
      setImprovingBullet(null);
    }
  };

  if (!resume) return <div className="flex justify-center items-center h-screen"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between no-print sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/dashboard")} className="text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <input
            className="text-sm font-semibold text-gray-900 border-none outline-none bg-transparent"
            value={resume.title}
            onChange={(e) => update("title", e.target.value)}
          />
          {saved && <span className="text-xs text-green-500">✓ Saved</span>}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={resume.template}
            onChange={(e) => update("template", e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600"
          >
            <option value="modern">Modern</option>
            <option value="classic">Classic</option>
            <option value="minimal">Minimal</option>
          </select>
          <button onClick={() => setShowPreview(!showPreview)} className="btn-secondary flex items-center gap-1 text-sm py-1.5">
            <Eye className="w-4 h-4" /> {showPreview ? "Edit" : "Preview"}
          </button>
          <button onClick={() => exportToPDF(resume)} className="btn-secondary flex items-center gap-1 text-sm py-1.5">
            <Download className="w-4 h-4" /> Export
          </button>
          <button onClick={() => navigate(`/ats/${id}`)} className="btn-secondary flex items-center gap-1 text-sm py-1.5">
            <BarChart2 className="w-4 h-4" /> ATS Check
          </button>
          <button onClick={() => save()} className="btn-primary flex items-center gap-1 text-sm py-1.5" disabled={saving}>
            <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto px-6 py-6 ${showPreview ? "grid grid-cols-2 gap-6" : ""}`}>
        {/* Form Section */}
        <div className={showPreview ? "" : "max-w-2xl mx-auto"}>
          {/* Step Nav */}
          <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 shadow-sm border border-gray-200 overflow-x-auto">
            {STEPS.map((s, i) => (
              <button
                key={s}
                onClick={() => setStep(i)}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${step === i ? "bg-blue-600 text-white" : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"}`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Step 0: Personal Info */}
          {step === 0 && (
            <PersonalStep resume={resume} updatePersonal={updatePersonal} aiAPI={aiAPI} />
          )}

          {/* Step 1: Experience */}
          {step === 1 && (
            <ExperienceStep resume={resume} update={update} improveBulletAI={improveBulletAI} improvingBullet={improvingBullet} />
          )}

          {/* Step 2: Education */}
          {step === 2 && (
            <EducationStep resume={resume} update={update} />
          )}

          {/* Step 3: Skills */}
          {step === 3 && (
            <SkillsStep resume={resume} update={update} />
          )}

          {/* Step 4: Projects */}
          {step === 4 && (
            <ProjectsStep resume={resume} update={update} improveBulletAI={improveBulletAI} improvingBullet={improvingBullet} />
          )}

          {/* Step 5: Certifications */}
          {step === 5 && (
            <CertificationsStep resume={resume} update={update} />
          )}

          {/* Nav Buttons */}
          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(Math.max(0, step - 1))} className="btn-secondary flex items-center gap-1" disabled={step === 0}>
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            {step < STEPS.length - 1 ? (
              <button onClick={() => { save(); setStep(step + 1); }} className="btn-primary flex items-center gap-1">
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={() => save()} className="btn-primary flex items-center gap-1">
                <Save className="w-4 h-4" /> Save Resume
              </button>
            )}
          </div>
        </div>

        {/* Live Preview */}
        {showPreview && (
          <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
            <ResumePreview resume={resume} />
          </div>
        )}
      </div>
    </div>
  );
};

// ---- Sub-components for each step ----

const PersonalStep = ({ resume, updatePersonal, aiAPI }) => {
  const p = resume.personalInfo || {};
  const [genLoading, setGenLoading] = useState(false);

  const generateSummary = async () => {
    if (!p.name) return alert("Enter your name first");
    setGenLoading(true);
    try {
      const skills = [...(resume.skills?.technical || []), ...(resume.skills?.tools || [])];
      const { data } = await aiAPI.generateSummary({ name: p.name, role: "Software Developer", skills, experience: "2" });
      updatePersonal("summary", data.summary);
    } catch (err) {
      alert("AI generation failed.");
    } finally {
      setGenLoading(false);
    }
  };

  return (
    <div className="card space-y-4">
      <h2 className="text-lg font-semibold">Personal Information</h2>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Full Name *</label><input className="input" value={p.name || ""} onChange={(e) => updatePersonal("name", e.target.value)} placeholder="Ali Ahmed" /></div>
        <div><label className="label">Email *</label><input className="input" type="email" value={p.email || ""} onChange={(e) => updatePersonal("email", e.target.value)} placeholder="ali@email.com" /></div>
        <div><label className="label">Phone</label><input className="input" value={p.phone || ""} onChange={(e) => updatePersonal("phone", e.target.value)} placeholder="+92 300 1234567" /></div>
        <div><label className="label">Location</label><input className="input" value={p.location || ""} onChange={(e) => updatePersonal("location", e.target.value)} placeholder="Karachi, Pakistan" /></div>
        <div><label className="label">LinkedIn</label><input className="input" value={p.linkedin || ""} onChange={(e) => updatePersonal("linkedin", e.target.value)} placeholder="linkedin.com/in/ali" /></div>
        <div><label className="label">GitHub</label><input className="input" value={p.github || ""} onChange={(e) => updatePersonal("github", e.target.value)} placeholder="github.com/ali" /></div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="label mb-0">Professional Summary</label>
          <button onClick={generateSummary} disabled={genLoading} className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700">
            <Sparkles className="w-3 h-3" /> {genLoading ? "Generating..." : "AI Generate"}
          </button>
        </div>
        <textarea className="input h-28 resize-none" value={p.summary || ""} onChange={(e) => updatePersonal("summary", e.target.value)} placeholder="Write a professional summary or click AI Generate..." />
      </div>
    </div>
  );
};

const ExperienceStep = ({ resume, update, improveBulletAI, improvingBullet }) => {
  const experiences = resume.experience || [];

  const addExp = () => update("experience", [...experiences, { company: "", position: "", startDate: "", endDate: "", current: false, bullets: [""] }]);
  const removeExp = (i) => update("experience", experiences.filter((_, idx) => idx !== i));
  const updateExp = (i, field, value) => {
    const updated = [...experiences];
    updated[i] = { ...updated[i], [field]: value };
    update("experience", updated);
  };
  const addBullet = (i) => {
    const updated = [...experiences];
    updated[i].bullets = [...(updated[i].bullets || []), ""];
    update("experience", updated);
  };
  const updateBullet = (i, bi, value) => {
    const updated = [...experiences];
    updated[i].bullets[bi] = value;
    update("experience", updated);
  };
  const removeBullet = (i, bi) => {
    const updated = [...experiences];
    updated[i].bullets = updated[i].bullets.filter((_, idx) => idx !== bi);
    update("experience", updated);
  };

  return (
    <div className="space-y-4">
      {experiences.map((exp, i) => (
        <div key={i} className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Experience {i + 1}</h3>
            <button onClick={() => removeExp(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div><label className="label">Company</label><input className="input" value={exp.company} onChange={(e) => updateExp(i, "company", e.target.value)} placeholder="Google" /></div>
            <div><label className="label">Position</label><input className="input" value={exp.position} onChange={(e) => updateExp(i, "position", e.target.value)} placeholder="Software Engineer" /></div>
            <div><label className="label">Start Date</label><input className="input" value={exp.startDate} onChange={(e) => updateExp(i, "startDate", e.target.value)} placeholder="Jan 2022" /></div>
            <div>
              <label className="label">End Date</label>
              <input className="input" value={exp.current ? "Present" : exp.endDate} onChange={(e) => updateExp(i, "endDate", e.target.value)} placeholder="Dec 2023" disabled={exp.current} />
              <label className="flex items-center gap-2 mt-1 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" checked={exp.current} onChange={(e) => updateExp(i, "current", e.target.checked)} className="rounded" />
                Currently working here
              </label>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">Bullet Points</label>
              <button onClick={() => addBullet(i)} className="text-xs text-blue-600 flex items-center gap-1"><Plus className="w-3 h-3" /> Add</button>
            </div>
            {(exp.bullets || []).map((bullet, bi) => (
              <div key={bi} className="flex gap-2 mb-2">
                <input
                  className="input flex-1 text-sm"
                  value={bullet}
                  onChange={(e) => updateBullet(i, bi, e.target.value)}
                  placeholder="Describe your achievement with impact..."
                />
                <button
                  onClick={() => improveBulletAI("experience", i, bi, bullet)}
                  disabled={improvingBullet === `experience-${i}-${bi}` || !bullet}
                  className="px-2 py-1 text-purple-600 hover:bg-purple-50 rounded border border-purple-200 text-xs whitespace-nowrap"
                  title="Improve with AI"
                >
                  {improvingBullet === `experience-${i}-${bi}` ? "..." : <Sparkles className="w-3.5 h-3.5" />}
                </button>
                <button onClick={() => removeBullet(i, bi)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </div>
      ))}
      <button onClick={addExp} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-4 text-gray-400 hover:border-blue-400 hover:text-blue-500 flex items-center justify-center gap-2 transition-colors">
        <Plus className="w-4 h-4" /> Add Experience
      </button>
    </div>
  );
};

const EducationStep = ({ resume, update }) => {
  const education = resume.education || [];
  const addEdu = () => update("education", [...education, { institution: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" }]);
  const removeEdu = (i) => update("education", education.filter((_, idx) => idx !== i));
  const updateEdu = (i, field, value) => {
    const updated = [...education];
    updated[i] = { ...updated[i], [field]: value };
    update("education", updated);
  };

  return (
    <div className="space-y-4">
      {education.map((edu, i) => (
        <div key={i} className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Education {i + 1}</h3>
            <button onClick={() => removeEdu(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2"><label className="label">Institution</label><input className="input" value={edu.institution} onChange={(e) => updateEdu(i, "institution", e.target.value)} placeholder="FAST NUCES" /></div>
            <div><label className="label">Degree</label><input className="input" value={edu.degree} onChange={(e) => updateEdu(i, "degree", e.target.value)} placeholder="Bachelor of Science" /></div>
            <div><label className="label">Field</label><input className="input" value={edu.field} onChange={(e) => updateEdu(i, "field", e.target.value)} placeholder="Computer Science" /></div>
            <div><label className="label">Start</label><input className="input" value={edu.startDate} onChange={(e) => updateEdu(i, "startDate", e.target.value)} placeholder="2020" /></div>
            <div><label className="label">End</label><input className="input" value={edu.endDate} onChange={(e) => updateEdu(i, "endDate", e.target.value)} placeholder="2024" /></div>
            <div><label className="label">GPA (optional)</label><input className="input" value={edu.gpa} onChange={(e) => updateEdu(i, "gpa", e.target.value)} placeholder="3.8/4.0" /></div>
          </div>
        </div>
      ))}
      <button onClick={addEdu} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-4 text-gray-400 hover:border-blue-400 hover:text-blue-500 flex items-center justify-center gap-2 transition-colors">
        <Plus className="w-4 h-4" /> Add Education
      </button>
    </div>
  );
};

const SkillsStep = ({ resume, update }) => {
  const skills = resume.skills || { technical: [], soft: [], languages: [], tools: [] };
  const [inputs, setInputs] = useState({ technical: "", soft: "", languages: "", tools: "" });

  const addSkill = (type) => {
    if (!inputs[type].trim()) return;
    const updated = { ...skills, [type]: [...(skills[type] || []), inputs[type].trim()] };
    update("skills", updated);
    setInputs({ ...inputs, [type]: "" });
  };

  const removeSkill = (type, idx) => {
    const updated = { ...skills, [type]: skills[type].filter((_, i) => i !== idx) };
    update("skills", updated);
  };

  const SkillGroup = ({ type, label, placeholder }) => (
    <div className="card">
      <h3 className="font-semibold mb-3">{label}</h3>
      <div className="flex gap-2 mb-3">
        <input
          className="input"
          value={inputs[type]}
          onChange={(e) => setInputs({ ...inputs, [type]: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && addSkill(type)}
          placeholder={placeholder}
        />
        <button onClick={() => addSkill(type)} className="btn-primary px-3"><Plus className="w-4 h-4" /></button>
      </div>
      <div className="flex flex-wrap gap-2">
        {(skills[type] || []).map((skill, i) => (
          <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
            {skill}
            <button onClick={() => removeSkill(type, i)} className="text-blue-400 hover:text-blue-600 ml-1">×</button>
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <SkillGroup type="technical" label="Technical Skills" placeholder="React, Node.js, Python..." />
      <SkillGroup type="tools" label="Tools & Technologies" placeholder="Git, Docker, AWS..." />
      <SkillGroup type="languages" label="Programming Languages" placeholder="JavaScript, Python, Java..." />
      <SkillGroup type="soft" label="Soft Skills" placeholder="Leadership, Communication..." />
    </div>
  );
};

const ProjectsStep = ({ resume, update, improveBulletAI, improvingBullet }) => {
  const projects = resume.projects || [];
  const addProject = () => update("projects", [...projects, { name: "", description: "", techStack: [], github: "", live: "", bullets: [""] }]);
  const removeProject = (i) => update("projects", projects.filter((_, idx) => idx !== i));
  const updateProject = (i, field, value) => {
    const updated = [...projects];
    updated[i] = { ...updated[i], [field]: value };
    update("projects", updated);
  };
  const addBullet = (i) => {
    const updated = [...projects];
    updated[i].bullets = [...(updated[i].bullets || []), ""];
    update("projects", updated);
  };
  const updateBullet = (i, bi, value) => {
    const updated = [...projects];
    updated[i].bullets[bi] = value;
    update("projects", updated);
  };

  return (
    <div className="space-y-4">
      {projects.map((proj, i) => (
        <div key={i} className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Project {i + 1}</h3>
            <button onClick={() => removeProject(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="col-span-2"><label className="label">Project Name</label><input className="input" value={proj.name} onChange={(e) => updateProject(i, "name", e.target.value)} placeholder="ATS Resume Builder" /></div>
            <div><label className="label">GitHub URL</label><input className="input" value={proj.github} onChange={(e) => updateProject(i, "github", e.target.value)} placeholder="github.com/..." /></div>
            <div><label className="label">Live URL</label><input className="input" value={proj.live} onChange={(e) => updateProject(i, "live", e.target.value)} placeholder="myproject.vercel.app" /></div>
            <div className="col-span-2">
              <label className="label">Tech Stack (comma separated)</label>
              <input className="input" value={(proj.techStack || []).join(", ")} onChange={(e) => updateProject(i, "techStack", e.target.value.split(",").map(s => s.trim()).filter(Boolean))} placeholder="React, Node.js, MongoDB" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">Bullet Points</label>
              <button onClick={() => addBullet(i)} className="text-xs text-blue-600 flex items-center gap-1"><Plus className="w-3 h-3" /> Add</button>
            </div>
            {(proj.bullets || []).map((bullet, bi) => (
              <div key={bi} className="flex gap-2 mb-2">
                <input className="input flex-1 text-sm" value={bullet} onChange={(e) => updateBullet(i, bi, e.target.value)} placeholder="Describe what you built..." />
                <button onClick={() => improveBulletAI("projects", i, bi, bullet)} disabled={improvingBullet === `projects-${i}-${bi}` || !bullet} className="px-2 py-1 text-purple-600 hover:bg-purple-50 rounded border border-purple-200 text-xs" title="AI Improve">
                  {improvingBullet === `projects-${i}-${bi}` ? "..." : <Sparkles className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
      <button onClick={addProject} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-4 text-gray-400 hover:border-blue-400 hover:text-blue-500 flex items-center justify-center gap-2 transition-colors">
        <Plus className="w-4 h-4" /> Add Project
      </button>
    </div>
  );
};

const CertificationsStep = ({ resume, update }) => {
  const certs = resume.certifications || [];
  const addCert = () => update("certifications", [...certs, { name: "", issuer: "", date: "", url: "" }]);
  const removeCert = (i) => update("certifications", certs.filter((_, idx) => idx !== i));
  const updateCert = (i, field, value) => {
    const updated = [...certs];
    updated[i] = { ...updated[i], [field]: value };
    update("certifications", updated);
  };

  return (
    <div className="space-y-4">
      {certs.map((cert, i) => (
        <div key={i} className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Certification {i + 1}</h3>
            <button onClick={() => removeCert(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2"><label className="label">Certification Name</label><input className="input" value={cert.name} onChange={(e) => updateCert(i, "name", e.target.value)} placeholder="AWS Certified Developer" /></div>
            <div><label className="label">Issuing Organization</label><input className="input" value={cert.issuer} onChange={(e) => updateCert(i, "issuer", e.target.value)} placeholder="Amazon Web Services" /></div>
            <div><label className="label">Date</label><input className="input" value={cert.date} onChange={(e) => updateCert(i, "date", e.target.value)} placeholder="Dec 2023" /></div>
            <div className="col-span-2"><label className="label">Certificate URL</label><input className="input" value={cert.url} onChange={(e) => updateCert(i, "url", e.target.value)} placeholder="https://..." /></div>
          </div>
        </div>
      ))}
      <button onClick={addCert} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-4 text-gray-400 hover:border-blue-400 hover:text-blue-500 flex items-center justify-center gap-2 transition-colors">
        <Plus className="w-4 h-4" /> Add Certification
      </button>
    </div>
  );
};

export default ResumeBuilder;
