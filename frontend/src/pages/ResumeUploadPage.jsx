import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Upload, FileText, CheckCircle, AlertCircle, Compass, FileUp } from 'lucide-react';

const TARGET_ROLES = [
  { id: '1', name: 'Software Engineer' },
  { id: '2', name: 'Full Stack Developer' },
  { id: '3', name: 'AI Engineer' },
  { id: '4', name: 'Data Analyst' },
];

export default function ResumeUploadPage({ targetRoleId, targetRoleName, updateTargetRole }) {
  const [selectedRole, setSelectedRole] = useState(targetRoleId);
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === "application/pdf") {
        setFile(droppedFile);
        setError('');
      } else {
        setError("Only PDF files are supported.");
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.name.toLowerCase().endsWith('.pdf')) {
        setFile(selectedFile);
        setError('');
      } else {
        setError("Only PDF files are supported.");
      }
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a resume file.");
      return;
    }
    
    setLoading(true);
    setError('');

    // Save target role configuration
    const roleObj = TARGET_ROLES.find(r => r.id === selectedRole);
    updateTargetRole(selectedRole, roleObj.name);

    try {
      // Step 1: Upload resume PDF
      setCurrentStep('Parsing PDF resume using Apache PDFBox...');
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadRes = await api.post('/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const resumeId = uploadRes.data.id;

      // Step 2: Extract skills
      setCurrentStep('Extracting skills against the role dictionary...');
      await api.post('/analysis/extract-skills', { resumeId });

      // Step 3: Calculate score
      setCurrentStep('Calculating Placement Readiness Score...');
      await api.post('/readiness/calculate', { 
        resumeId, 
        roleId: parseInt(selectedRole) 
      });

      // Step 4: Generate roadmap
      setCurrentStep('Generating personalized milestones...');
      await api.post('/roadmap/generate', { 
        resumeId, 
        roleId: parseInt(selectedRole) 
      });

      setCurrentStep('All calculations complete! Preparing report...');
      setTimeout(() => {
        navigate('/gap-report');
      }, 1000);

    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) {
        const msg = err.response.data.error || 'Pipeline calculation failed.';
        setError(msg);
      } else {
        setError('Connection failed. Please ensure the backend is running.');
      }
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-white">Upload Your Resume</h2>
        <p className="text-slate-400 mt-1">
          Select your target role and upload your PDF. We'll analyze your skills and map out your readiness index.
        </p>
      </div>

      <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-800">
        {error && (
          <div className="mb-6 flex items-start space-x-2 bg-rose-950/40 border border-rose-900/60 p-3.5 rounded-lg text-rose-350 text-xs">
            <AlertCircle className="h-4.5 w-4.5 text-rose-450 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
            {/* Spinning Indicator */}
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500"></div>
              <div className="absolute inset-0 flex items-center justify-center text-indigo-400">
                <FileUp className="h-6 w-6 animate-pulse" />
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-bold text-slate-200">Processing Readiness Profile</h4>
              <p className="text-sm text-indigo-400 font-medium animate-pulse">{currentStep}</p>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              This will parse your PDF, extract terms, calculate readiness metrics, and generate learning roadmaps. Please do not close this window.
            </p>
          </div>
        ) : (
          <form onSubmit={handleUpload} className="space-y-6">
            
            {/* Role dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-350 uppercase tracking-wider block">
                Target Role
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Compass className="h-4.5 w-4.5" />
                </div>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-200 transition outline-none cursor-pointer appearance-none"
                >
                  {TARGET_ROLES.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-500">
                  <span className="text-xs">▼</span>
                </div>
              </div>
            </div>

            {/* Drag & drop file upload */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-350 uppercase tracking-wider block">
                Resume PDF File
              </label>
              
              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition cursor-pointer relative ${
                  dragActive 
                    ? "border-indigo-500 bg-indigo-950/20" 
                    : file 
                      ? "border-indigo-800/80 bg-slate-950/40" 
                      : "border-slate-800 hover:border-slate-700 bg-slate-950/20"
                }`}
              >
                <input
                  type="file"
                  id="resume-file-input"
                  onChange={handleFileChange}
                  accept=".pdf"
                  className="hidden"
                />
                
                <label htmlFor="resume-file-input" className="cursor-pointer block space-y-4">
                  {file ? (
                    <div className="space-y-2 flex flex-col items-center">
                      <div className="bg-indigo-950/80 border border-indigo-900/60 p-3 rounded-xl text-indigo-400">
                        <FileText className="h-8 w-8" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-200 block max-w-md truncate">
                          {file.name}
                        </span>
                        <span className="text-xs text-slate-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB • Ready to analyze
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 flex flex-col items-center">
                      <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-xl text-slate-500">
                        <Upload className="h-8 w-8" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-300 block">
                          Drag and drop your PDF resume here
                        </span>
                        <span className="text-xs text-slate-550 block mt-1">
                          or click to browse from files
                        </span>
                      </div>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-xl hover:shadow-indigo-500/20 transition text-sm cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              <span>Begin Readiness Profiling</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
