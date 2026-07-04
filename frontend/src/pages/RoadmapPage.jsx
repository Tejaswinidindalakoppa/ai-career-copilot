import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { AlertCircle, FileUp, CheckCircle, Calendar, GraduationCap, ArrowRight, PlayCircle } from 'lucide-react';

export default function RoadmapPage({ user, targetRoleId, targetRoleName }) {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Track completed milestones locally in user's browser
  const [completedMilestones, setCompletedMilestones] = useState(() => {
    const saved = localStorage.getItem(`roadmap_completed_${user.id}_${targetRoleId}`);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const response = await api.get(`/roadmap/${user.id}`);
        setRoadmap(response.data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setError('No learning roadmap found. Please upload your resume first.');
        } else {
          setError('Failed to fetch learning roadmap. Ensure backend is running.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmap();
  }, [user.id, targetRoleId]);

  const toggleMilestone = (index) => {
    const updated = {
      ...completedMilestones,
      [index]: !completedMilestones[index]
    };
    setCompletedMilestones(updated);
    localStorage.setItem(`roadmap_completed_${user.id}_${targetRoleId}`, JSON.stringify(updated));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error || !roadmap) {
    return (
      <div className="max-w-xl mx-auto glass p-8 rounded-2xl border border-slate-800 text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full bg-slate-850 flex items-center justify-center text-slate-500">
          <AlertCircle className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h4 className="font-bold text-slate-200">No Roadmap Generated</h4>
          <p className="text-sm text-slate-400 leading-relaxed">{error}</p>
        </div>
        <Link
          to="/upload"
          className="inline-flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm shadow-md transition"
        >
          <FileUp className="h-4 w-4" />
          <span>Go to Resume Upload</span>
        </Link>
      </div>
    );
  }

  const milestonesCount = roadmap.milestones.length;
  const completedCount = Object.values(completedMilestones).filter(Boolean).length;
  const progressPercent = milestonesCount > 0 ? Math.round((completedCount / milestonesCount) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-white">Learning Roadmap</h2>
          <p className="text-slate-400 mt-1">
            Addressing skill gaps for role: <strong className="text-indigo-400">{roadmap.roleName}</strong>
          </p>
        </div>
      </div>

      {/* Progress tracker */}
      <div className="glass-premium p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-xs text-indigo-400 uppercase tracking-widest font-bold block">Roadmap completion</span>
          <span className="text-2xl font-extrabold text-white">{completedCount} of {milestonesCount} Milestones</span>
        </div>

        <div className="w-full sm:w-1/2 space-y-2">
          <div className="flex justify-between text-xs text-slate-400 font-semibold">
            <span>Progress status</span>
            <span>{progressPercent}% Complete</span>
          </div>
          <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-850 p-0.5">
            <div 
              className="bg-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Milestones timeline list */}
      <div className="relative border-l border-slate-800 ml-4 pl-8 space-y-8 py-2">
        {roadmap.milestones.map((milestone, index) => {
          const isDone = !!completedMilestones[index];
          return (
            <div key={index} className="relative group">
              {/* Timeline marker node */}
              <button 
                onClick={() => toggleMilestone(index)}
                className={`absolute left-[-46px] top-1.5 w-9 h-9 rounded-full flex items-center justify-center border-2 transition cursor-pointer z-10 ${
                  isDone 
                    ? "bg-indigo-600 border-indigo-500 text-white" 
                    : "bg-slate-950 border-slate-850 hover:border-indigo-600 text-slate-500 hover:text-indigo-400"
                }`}
              >
                {isDone ? (
                  <CheckCircle className="h-4.5 w-4.5" />
                ) : (
                  <span className="text-xs font-extrabold">{index + 1}</span>
                )}
              </button>

              {/* Milestone Details Card */}
              <div 
                onClick={() => toggleMilestone(index)}
                className={`glass p-5 rounded-xl border transition cursor-pointer hover:border-slate-750 ${
                  isDone 
                    ? "border-indigo-950/60 opacity-60 bg-indigo-950/5" 
                    : "border-slate-800"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="space-y-1.5">
                    <h3 className={`text-base font-bold transition ${
                      isDone ? "text-slate-500 line-through" : "text-slate-200"
                    }`}>
                      {milestone.topic}
                    </h3>
                    <div className="flex items-center space-x-2 text-xs text-slate-500">
                      <GraduationCap className="h-4 w-4 shrink-0 text-slate-500" />
                      <span>ResourceType: <strong className="text-slate-400">{milestone.suggestedResourceType}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 text-xs text-indigo-400 font-bold shrink-0 self-start sm:self-center">
                    <Calendar className="h-4 w-4" />
                    <span>Est. Time: {milestone.estimatedWeeks} {milestone.estimatedWeeks === 1 ? 'Week' : 'Weeks'}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <Link
          to="/recommendations"
          className="inline-flex items-center space-x-1.5 text-sm font-bold text-indigo-400 hover:text-indigo-300 transition"
        >
          <span>Examine Company Targets & Interview Prep</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
// Note, typo text-slate-105 -> text-slate-200, text-slate-655 -> text-slate-500
