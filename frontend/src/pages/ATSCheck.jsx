import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { aiAPI, resumeAPI } from "../utils/api";
import { ArrowLeft, BarChart2, Zap, AlertCircle, CheckCircle, XCircle, Briefcase } from "lucide-react";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";

const ATSCheck = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [result, setResult] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [jobResult, setJobResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [jobLoading, setJobLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("ats");

  useEffect(() => {
    resumeAPI.getOne(id).then(({ data }) => setResume(data));
  }, [id]);

  const runATSCheck = async () => {
    setLoading(true);
    try {
      const { data } = await aiAPI.atsCheck(id);
      setResult(data);
    } catch (err) {
      alert("ATS check failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const runJobMatch = async () => {
    if (!jobDesc.trim()) return alert("Paste a job description first");
    setJobLoading(true);
    try {
      const { data } = await aiAPI.jobMatch(id, jobDesc);
      setJobResult(data);
    } catch (err) {
      alert("Job match failed: " + (err.response?.data?.message || err.message));
    } finally {
      setJobLoading(false);
    }
  };

  const ScoreGauge = ({ score, label }) => {
    const color = score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#ef4444";
    return (
      <div className="flex flex-col items-center">
        <RadialBarChart width={200} height={120} cx={100} cy={100} innerRadius={60} outerRadius={90} barSize={14} data={[{ value: score, fill: color }]} startAngle={180} endAngle={0}>
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar background clockWise dataKey="value" cornerRadius={8} />
        </RadialBarChart>
        <div className="text-4xl font-bold mt-[-50px]" style={{ color }}>{score}</div>
        <div className="text-sm text-gray-500 mt-1">{label}</div>
      </div>
    );
  };

  const TagList = ({ items, color }) => (
    <div className="flex flex-wrap gap-2 mt-2">
      {(items || []).map((item, i) => (
        <span key={i} className={`px-2.5 py-1 rounded-full text-xs font-medium ${color}`}>{item}</span>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(`/builder/${id}`)} className="text-gray-400 hover:text-gray-600"><ArrowLeft className="w-5 h-5" /></button>
            <div>
              <h1 className="font-bold text-gray-900">AI Analysis</h1>
              <p className="text-xs text-gray-500">{resume?.title}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6">
        {/* Tab Toggle */}
        <div className="flex gap-2 mb-6 bg-white rounded-xl p-1 shadow-sm border border-gray-200 w-fit">
          <button onClick={() => setActiveTab("ats")} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "ats" ? "bg-blue-600 text-white" : "text-gray-500 hover:text-gray-700"}`}>
            <BarChart2 className="w-4 h-4" /> ATS Score
          </button>
          <button onClick={() => setActiveTab("job")} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "job" ? "bg-blue-600 text-white" : "text-gray-500 hover:text-gray-700"}`}>
            <Briefcase className="w-4 h-4" /> Job Matcher
          </button>
        </div>

        {/* ATS Tab */}
        {activeTab === "ats" && (
          <div className="space-y-4">
            {!result ? (
              <div className="card text-center py-12">
                <BarChart2 className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Check Your ATS Score</h2>
                <p className="text-gray-500 text-sm mb-6">AI analyzes your resume for ATS compatibility, keywords, and formatting issues.</p>
                <button onClick={runATSCheck} disabled={loading} className="btn-primary flex items-center gap-2 mx-auto">
                  <Zap className="w-4 h-4" /> {loading ? "Analyzing..." : "Run ATS Check"}
                </button>
              </div>
            ) : (
              <>
                <div className="card flex flex-col items-center">
                  <ScoreGauge score={result.score} label="ATS Score" />
                  <p className="text-center text-gray-600 text-sm mt-2 max-w-md">{result.summary}</p>
                  <button onClick={runATSCheck} disabled={loading} className="btn-secondary mt-4 text-sm flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> {loading ? "Checking..." : "Re-check"}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.strengths?.length > 0 && (
                    <div className="card">
                      <div className="flex items-center gap-2 mb-3 text-green-600 font-semibold"><CheckCircle className="w-4 h-4" /> Strengths</div>
                      <ul className="space-y-1">{result.strengths.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-green-400">✓</span>{s}</li>)}</ul>
                    </div>
                  )}
                  {result.formattingIssues?.length > 0 && (
                    <div className="card">
                      <div className="flex items-center gap-2 mb-3 text-yellow-600 font-semibold"><AlertCircle className="w-4 h-4" /> Formatting Issues</div>
                      <ul className="space-y-1">{result.formattingIssues.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-yellow-400">⚠</span>{s}</li>)}</ul>
                    </div>
                  )}
                  {result.missingKeywords?.length > 0 && (
                    <div className="card">
                      <div className="flex items-center gap-2 mb-3 text-red-500 font-semibold"><XCircle className="w-4 h-4" /> Missing Keywords</div>
                      <TagList items={result.missingKeywords} color="bg-red-50 text-red-600" />
                    </div>
                  )}
                  {result.improvements?.length > 0 && (
                    <div className="card">
                      <div className="flex items-center gap-2 mb-3 text-blue-600 font-semibold"><Zap className="w-4 h-4" /> Improvements</div>
                      <ul className="space-y-1">{result.improvements.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-blue-400">→</span>{s}</li>)}</ul>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Job Matcher Tab */}
        {activeTab === "job" && (
          <div className="space-y-4">
            <div className="card">
              <h2 className="font-semibold mb-3">Paste Job Description</h2>
              <textarea
                className="input h-40 resize-none text-sm"
                placeholder="Paste the full job description here..."
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
              />
              <button onClick={runJobMatch} disabled={jobLoading} className="btn-primary mt-3 flex items-center gap-2">
                <Zap className="w-4 h-4" /> {jobLoading ? "Matching..." : "Match My Resume"}
              </button>
            </div>

            {jobResult && (
              <>
                <div className="card flex flex-col items-center">
                  <ScoreGauge score={jobResult.matchPercentage} label="Match Score" />
                  <p className="text-center text-gray-600 text-sm mt-2 max-w-md">{jobResult.summary}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {jobResult.strongPoints?.length > 0 && (
                    <div className="card">
                      <div className="flex items-center gap-2 mb-3 text-green-600 font-semibold"><CheckCircle className="w-4 h-4" /> Strong Points</div>
                      <ul className="space-y-1">{jobResult.strongPoints.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-green-400">✓</span>{s}</li>)}</ul>
                    </div>
                  )}
                  {jobResult.missingKeywords?.length > 0 && (
                    <div className="card">
                      <div className="flex items-center gap-2 mb-3 text-red-500 font-semibold"><XCircle className="w-4 h-4" /> Missing Keywords</div>
                      <TagList items={jobResult.missingKeywords} color="bg-red-50 text-red-600" />
                    </div>
                  )}
                  {jobResult.suggestions?.length > 0 && (
                    <div className="card col-span-2">
                      <div className="flex items-center gap-2 mb-3 text-blue-600 font-semibold"><Zap className="w-4 h-4" /> Suggestions</div>
                      <ul className="space-y-2">{jobResult.suggestions.map((s, i) => <li key={i} className="text-sm text-gray-600 flex gap-2"><span className="text-blue-400">→</span>{s}</li>)}</ul>
                    </div>
                  )}
                  {jobResult.rewrittenBullets?.length > 0 && (
                    <div className="card col-span-2">
                      <div className="flex items-center gap-2 mb-3 text-purple-600 font-semibold"><Zap className="w-4 h-4" /> AI Rewritten Bullets</div>
                      <ul className="space-y-2">{jobResult.rewrittenBullets.map((s, i) => <li key={i} className="text-sm text-gray-600 bg-purple-50 rounded-lg px-3 py-2 flex gap-2"><span className="text-purple-400">✦</span>{s}</li>)}</ul>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ATSCheck;
