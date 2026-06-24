import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { resumeAPI } from "../utils/api";
import { Plus, FileText, Trash2, Edit, BarChart2, LogOut, Zap } from "lucide-react";

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const { data } = await resumeAPI.getAll();
      setResumes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createNewResume = async () => {
    try {
      const { data } = await resumeAPI.create({
        title: "Untitled Resume",
        personalInfo: { name: user.name, email: user.email },
      });
      navigate(`/builder/${data._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteResume = async (id, e) => {
    e.stopPropagation();
    if (!confirm("Delete this resume?")) return;
    try {
      await resumeAPI.delete(id);
      setResumes(resumes.filter((r) => r._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const getScoreColor = (score) => {
    if (!score) return "text-gray-400";
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-500";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900">ATS Resume Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Hi, {user?.name?.split(" ")[0]}! 👋</span>
            <button onClick={logout} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Resumes</h1>
            <p className="text-gray-500 text-sm mt-1">{resumes.length} resume{resumes.length !== 1 ? "s" : ""} created</p>
          </div>
          <button onClick={createNewResume} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Resume
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="card flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{resumes.length}</div>
              <div className="text-sm text-gray-500">Total Resumes</div>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <BarChart2 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {resumes.filter((r) => r.atsScore).length}
              </div>
              <div className="text-sm text-gray-500">ATS Checked</div>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Zap className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {resumes.length > 0
                  ? Math.round(resumes.filter((r) => r.atsScore).reduce((a, r) => a + r.atsScore, 0) / (resumes.filter((r) => r.atsScore).length || 1))
                  : 0}
              </div>
              <div className="text-sm text-gray-500">Avg ATS Score</div>
            </div>
          </div>
        </div>

        {/* Resumes Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-500 mb-2">No resumes yet</h3>
            <p className="text-gray-400 mb-6">Create your first ATS-optimized resume</p>
            <button onClick={createNewResume} className="btn-primary">
              Create Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.map((resume) => (
              <div
                key={resume._id}
                onClick={() => navigate(`/builder/${resume._id}`)}
                className="card cursor-pointer hover:shadow-md hover:border-blue-200 transition-all duration-200 group"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(`/ats/${resume._id}`); }}
                      className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                      title="ATS Check"
                    >
                      <BarChart2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => deleteResume(resume._id, e)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-semibold text-gray-900 mb-1 truncate">{resume.title}</h3>
                <p className="text-sm text-gray-500 mb-3">
                  {resume.personalInfo?.name || "No name set"}
                </p>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">
                    {new Date(resume.updatedAt).toLocaleDateString()}
                  </span>
                  {resume.atsScore && (
                    <span className={`font-bold ${getScoreColor(resume.atsScore)}`}>
                      ATS: {resume.atsScore}/100
                    </span>
                  )}
                </div>
              </div>
            ))}

            {/* Add New Card */}
            <div
              onClick={createNewResume}
              className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 min-h-[160px]"
            >
              <Plus className="w-8 h-8 text-gray-300 mb-2" />
              <span className="text-sm text-gray-400">New Resume</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
