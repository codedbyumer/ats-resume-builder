const ResumePreview = ({ resume }) => {
  const template = resume?.template || "modern";

  if (template === "modern") return <ModernTemplate resume={resume} />;
  if (template === "classic") return <ClassicTemplate resume={resume} />;
  return <MinimalTemplate resume={resume} />;
};

// ---- MODERN TEMPLATE ----
const ModernTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  return (
    <div id="resume-preview" className="resume-page bg-white shadow-lg" style={{ width: "794px", minHeight: "1123px", fontFamily: "Georgia, serif", fontSize: "12px" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)", padding: "40px 48px 32px", color: "white" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "700", letterSpacing: "-0.5px", marginBottom: "4px" }}>{p.name || "Your Name"}</h1>
        <div style={{ display: "flex", gap: "20px", marginTop: "8px", opacity: 0.9, fontSize: "11px", flexWrap: "wrap" }}>
          {p.email && <span>✉ {p.email}</span>}
          {p.phone && <span>✆ {p.phone}</span>}
          {p.location && <span>📍 {p.location}</span>}
          {p.linkedin && <span>🔗 {p.linkedin}</span>}
          {p.github && <span>⌥ {p.github}</span>}
        </div>
      </div>

      <div style={{ padding: "32px 48px", display: "grid", gridTemplateColumns: "1fr 2fr", gap: "32px" }}>
        {/* Left Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Summary */}
          {p.summary && (
            <Section title="Summary" accent="#2563eb">
              <p style={{ lineHeight: "1.6", color: "#374151" }}>{p.summary}</p>
            </Section>
          )}

          {/* Skills */}
          {(resume?.skills?.technical?.length > 0 || resume?.skills?.tools?.length > 0) && (
            <Section title="Skills" accent="#2563eb">
              {resume.skills.technical?.length > 0 && (
                <div style={{ marginBottom: "8px" }}>
                  <div style={{ fontWeight: "600", fontSize: "10px", textTransform: "uppercase", color: "#6b7280", marginBottom: "4px" }}>Technical</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                    {resume.skills.technical.map((s, i) => <Tag key={i} text={s} />)}
                  </div>
                </div>
              )}
              {resume.skills.tools?.length > 0 && (
                <div style={{ marginBottom: "8px" }}>
                  <div style={{ fontWeight: "600", fontSize: "10px", textTransform: "uppercase", color: "#6b7280", marginBottom: "4px" }}>Tools</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                    {resume.skills.tools.map((s, i) => <Tag key={i} text={s} />)}
                  </div>
                </div>
              )}
              {resume.skills.languages?.length > 0 && (
                <div>
                  <div style={{ fontWeight: "600", fontSize: "10px", textTransform: "uppercase", color: "#6b7280", marginBottom: "4px" }}>Languages</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                    {resume.skills.languages.map((s, i) => <Tag key={i} text={s} />)}
                  </div>
                </div>
              )}
            </Section>
          )}

          {/* Education */}
          {resume?.education?.length > 0 && (
            <Section title="Education" accent="#2563eb">
              {resume.education.map((edu, i) => (
                <div key={i} style={{ marginBottom: "12px" }}>
                  <div style={{ fontWeight: "600" }}>{edu.degree}</div>
                  <div style={{ color: "#2563eb", fontSize: "11px" }}>{edu.field}</div>
                  <div style={{ color: "#374151" }}>{edu.institution}</div>
                  <div style={{ color: "#9ca3af", fontSize: "10px" }}>{edu.startDate} – {edu.endDate}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</div>
                </div>
              ))}
            </Section>
          )}

          {/* Certifications */}
          {resume?.certifications?.length > 0 && (
            <Section title="Certifications" accent="#2563eb">
              {resume.certifications.map((cert, i) => (
                <div key={i} style={{ marginBottom: "8px" }}>
                  <div style={{ fontWeight: "600", fontSize: "11px" }}>{cert.name}</div>
                  <div style={{ color: "#6b7280", fontSize: "10px" }}>{cert.issuer} · {cert.date}</div>
                </div>
              ))}
            </Section>
          )}
        </div>

        {/* Right Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Experience */}
          {resume?.experience?.length > 0 && (
            <Section title="Experience" accent="#2563eb">
              {resume.experience.map((exp, i) => (
                <div key={i} style={{ marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: "700", fontSize: "13px" }}>{exp.position}</div>
                      <div style={{ color: "#2563eb", fontWeight: "500" }}>{exp.company}</div>
                    </div>
                    <div style={{ color: "#9ca3af", fontSize: "10px", whiteSpace: "nowrap" }}>{exp.startDate} – {exp.current ? "Present" : exp.endDate}</div>
                  </div>
                  {exp.bullets?.length > 0 && (
                    <ul style={{ marginTop: "6px", paddingLeft: "16px" }}>
                      {exp.bullets.filter(Boolean).map((b, bi) => <li key={bi} style={{ marginBottom: "3px", lineHeight: "1.5", color: "#374151" }}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </Section>
          )}

          {/* Projects */}
          {resume?.projects?.length > 0 && (
            <Section title="Projects" accent="#2563eb">
              {resume.projects.map((proj, i) => (
                <div key={i} style={{ marginBottom: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div style={{ fontWeight: "700", fontSize: "13px" }}>{proj.name}</div>
                    <div style={{ fontSize: "10px", color: "#6b7280" }}>
                      {proj.github && <span>{proj.github}</span>}
                    </div>
                  </div>
                  {proj.techStack?.length > 0 && (
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", margin: "4px 0" }}>
                      {proj.techStack.map((t, ti) => <Tag key={ti} text={t} small />)}
                    </div>
                  )}
                  {proj.bullets?.length > 0 && (
                    <ul style={{ paddingLeft: "16px" }}>
                      {proj.bullets.filter(Boolean).map((b, bi) => <li key={bi} style={{ marginBottom: "3px", lineHeight: "1.5", color: "#374151" }}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </Section>
          )}
        </div>
      </div>
    </div>
  );
};

// ---- CLASSIC TEMPLATE ----
const ClassicTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  return (
    <div id="resume-preview" className="resume-page bg-white shadow-lg" style={{ width: "794px", minHeight: "1123px", fontFamily: "'Times New Roman', serif", fontSize: "12px", padding: "48px" }}>
      <div style={{ textAlign: "center", borderBottom: "2px solid #1f2937", paddingBottom: "16px", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase" }}>{p.name || "Your Name"}</h1>
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "6px", fontSize: "11px", color: "#374151", flexWrap: "wrap" }}>
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
        </div>
      </div>

      {p.summary && (
        <ClassicSection title="PROFESSIONAL SUMMARY">
          <p style={{ lineHeight: "1.7", color: "#374151" }}>{p.summary}</p>
        </ClassicSection>
      )}

      {resume?.experience?.length > 0 && (
        <ClassicSection title="EXPERIENCE">
          {resume.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div><strong>{exp.position}</strong>, {exp.company}</div>
                <div>{exp.startDate} – {exp.current ? "Present" : exp.endDate}</div>
              </div>
              {exp.bullets?.filter(Boolean).map((b, bi) => <div key={bi} style={{ marginLeft: "16px", marginTop: "3px" }}>• {b}</div>)}
            </div>
          ))}
        </ClassicSection>
      )}

      {resume?.education?.length > 0 && (
        <ClassicSection title="EDUCATION">
          {resume.education.map((edu, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <div><strong>{edu.degree} in {edu.field}</strong> — {edu.institution}{edu.gpa ? ` (GPA: ${edu.gpa})` : ""}</div>
              <div>{edu.startDate} – {edu.endDate}</div>
            </div>
          ))}
        </ClassicSection>
      )}

      {(resume?.skills?.technical?.length > 0) && (
        <ClassicSection title="SKILLS">
          <div>Technical: {resume.skills.technical?.join(", ")}</div>
          {resume.skills.tools?.length > 0 && <div>Tools: {resume.skills.tools.join(", ")}</div>}
          {resume.skills.languages?.length > 0 && <div>Languages: {resume.skills.languages.join(", ")}</div>}
        </ClassicSection>
      )}

      {resume?.projects?.length > 0 && (
        <ClassicSection title="PROJECTS">
          {resume.projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: "12px" }}>
              <div><strong>{proj.name}</strong>{proj.techStack?.length > 0 ? ` | ${proj.techStack.join(", ")}` : ""}</div>
              {proj.bullets?.filter(Boolean).map((b, bi) => <div key={bi} style={{ marginLeft: "16px", marginTop: "3px" }}>• {b}</div>)}
            </div>
          ))}
        </ClassicSection>
      )}
    </div>
  );
};

// ---- MINIMAL TEMPLATE ----
const MinimalTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  return (
    <div id="resume-preview" className="resume-page bg-white shadow-lg" style={{ width: "794px", minHeight: "1123px", fontFamily: "system-ui, sans-serif", fontSize: "12px", padding: "48px 56px" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "30px", fontWeight: "300", letterSpacing: "-1px", color: "#111827" }}>{p.name || "Your Name"}</h1>
        <div style={{ display: "flex", gap: "12px", marginTop: "4px", fontSize: "11px", color: "#6b7280", flexWrap: "wrap" }}>
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>· {p.phone}</span>}
          {p.location && <span>· {p.location}</span>}
          {p.github && <span>· {p.github}</span>}
        </div>
        {p.summary && <p style={{ marginTop: "12px", lineHeight: "1.6", color: "#374151", maxWidth: "600px" }}>{p.summary}</p>}
      </div>

      {resume?.experience?.length > 0 && (
        <MinSection title="Experience">
          {resume.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "14px", display: "grid", gridTemplateColumns: "1fr 3fr", gap: "16px" }}>
              <div style={{ color: "#6b7280", fontSize: "10px", paddingTop: "2px" }}>{exp.startDate} –<br />{exp.current ? "Present" : exp.endDate}</div>
              <div>
                <div style={{ fontWeight: "600" }}>{exp.position} <span style={{ fontWeight: "400", color: "#6b7280" }}>@ {exp.company}</span></div>
                {exp.bullets?.filter(Boolean).map((b, bi) => <div key={bi} style={{ color: "#374151", marginTop: "3px" }}>– {b}</div>)}
              </div>
            </div>
          ))}
        </MinSection>
      )}

      {resume?.education?.length > 0 && (
        <MinSection title="Education">
          {resume.education.map((edu, i) => (
            <div key={i} style={{ marginBottom: "10px", display: "grid", gridTemplateColumns: "1fr 3fr", gap: "16px" }}>
              <div style={{ color: "#6b7280", fontSize: "10px" }}>{edu.startDate} – {edu.endDate}</div>
              <div><span style={{ fontWeight: "600" }}>{edu.degree} in {edu.field}</span> — {edu.institution}</div>
            </div>
          ))}
        </MinSection>
      )}

      {resume?.skills?.technical?.length > 0 && (
        <MinSection title="Skills">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {[...(resume.skills.technical || []), ...(resume.skills.tools || []), ...(resume.skills.languages || [])].map((s, i) => (
              <span key={i} style={{ border: "1px solid #e5e7eb", borderRadius: "4px", padding: "2px 8px", fontSize: "11px" }}>{s}</span>
            ))}
          </div>
        </MinSection>
      )}

      {resume?.projects?.length > 0 && (
        <MinSection title="Projects">
          {resume.projects.map((proj, i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <div style={{ fontWeight: "600" }}>{proj.name} <span style={{ fontWeight: "400", color: "#6b7280", fontSize: "11px" }}>{proj.techStack?.join(", ")}</span></div>
              {proj.bullets?.filter(Boolean).map((b, bi) => <div key={bi} style={{ color: "#374151", marginTop: "2px" }}>– {b}</div>)}
            </div>
          ))}
        </MinSection>
      )}
    </div>
  );
};

// Helper Components
const Tag = ({ text, small }) => (
  <span style={{ background: "#eff6ff", color: "#1d4ed8", padding: small ? "1px 6px" : "2px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: "500" }}>{text}</span>
);

const Section = ({ title, accent, children }) => (
  <div>
    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
      <div style={{ width: "3px", height: "16px", background: accent, borderRadius: "2px" }}></div>
      <div style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#1f2937" }}>{title}</div>
    </div>
    {children}
  </div>
);

const ClassicSection = ({ title, children }) => (
  <div style={{ marginBottom: "16px" }}>
    <div style={{ fontWeight: "700", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", borderBottom: "1px solid #9ca3af", paddingBottom: "4px", marginBottom: "8px" }}>{title}</div>
    {children}
  </div>
);

const MinSection = ({ title, children }) => (
  <div style={{ marginBottom: "20px" }}>
    <div style={{ fontWeight: "700", fontSize: "10px", textTransform: "uppercase", letterSpacing: "2px", color: "#9ca3af", marginBottom: "10px" }}>{title}</div>
    {children}
  </div>
);

export default ResumePreview;
