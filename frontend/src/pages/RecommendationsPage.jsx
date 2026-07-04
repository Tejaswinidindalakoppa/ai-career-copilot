import React, { useState, useEffect } from 'react';
import api from '../api';
import { Building2, CheckSquare, Square, AlertCircle, Award, Compass, Sparkles } from 'lucide-react';

export default function RecommendationsPage({ targetRoleName }) {
  const [companies, setCompanies] = useState([]);
  const [prepTopics, setPrepTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Track checked prep topics in local storage
  const [completedTopics, setCompletedTopics] = useState(() => {
    const saved = localStorage.getItem(`prep_completed_${targetRoleName}`);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError('');
        
        const compResponse = await api.get(`/recommendations/companies?role=${encodeURIComponent(targetRoleName)}`);
        setCompanies(compResponse.data);

        const prepResponse = await api.get(`/recommendations/interview-prep?role=${encodeURIComponent(targetRoleName)}`);
        setPrepTopics(prepResponse.data);
      } catch (err) {
        setError('Failed to fetch recommendations. Ensure backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [targetRoleName]);

  const toggleTopic = (topic) => {
    const updated = {
      ...completedTopics,
      [topic]: !completedTopics[topic]
    };
    setCompletedTopics(updated);
    localStorage.setItem(`prep_completed_${targetRoleName}`, JSON.stringify(updated));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto glass p-8 rounded-2xl border border-slate-800 text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-full bg-slate-850 flex items-center justify-center text-slate-500">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h4 className="font-bold text-slate-200">Retrieval Failure</h4>
        <p className="text-sm text-slate-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-extrabold text-white">Target Companies & Interview Prep</h2>
        <p className="text-slate-400 mt-1">
          Recommendations aligned with your target role: <strong className="text-indigo-400">{targetRoleName}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side: Companies Tiers */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <Building2 className="h-5 w-5 text-indigo-400" />
            <h3 className="text-xl font-bold text-white">Target Companies by Tier</h3>
          </div>

          <div className="space-y-6">
            {companies.map((tier, index) => (
              <div key={index} className="glass p-5 rounded-xl border border-slate-800 space-y-4">
                <div className="border-b border-slate-850 pb-2">
                  <h4 className="font-bold text-sm text-indigo-400 uppercase tracking-wider">{tier.tierName}</h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {tier.companies.map((company, i) => (
                    <span 
                      key={i} 
                      className="bg-slate-950/60 hover:bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold px-3 py-2 rounded-lg transition"
                    >
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Interview Checklist */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <CheckSquare className="h-5 w-5 text-indigo-400" />
            <h3 className="text-xl font-bold text-white">Interview Prep Checklist</h3>
          </div>

          <div className="glass p-6 rounded-xl border border-slate-800 space-y-4">
            <div className="bg-indigo-950/40 border border-indigo-900/60 p-4 rounded-xl flex items-start space-x-2.5 text-indigo-400 mb-2">
              <Sparkles className="h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-bold block">Prep Focus</span>
                <span className="text-xs text-slate-400 mt-1 block">
                  Verify these foundational concepts regularly. Mark off items to track your technical coverage.
                </span>
              </div>
            </div>

            <div className="divide-y divide-slate-850">
              {prepTopics.map((topic, index) => {
                const isDone = !!completedTopics[topic];
                return (
                  <div 
                    key={index} 
                    onClick={() => toggleTopic(topic)}
                    className="py-3.5 flex items-start space-x-3 cursor-pointer hover:bg-slate-900/10 transition rounded-lg px-2"
                  >
                    <button className="text-indigo-400 shrink-0 mt-0.5">
                      {isDone ? (
                        <CheckSquare className="h-5 w-5 text-indigo-500 fill-indigo-950" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-700" />
                      )}
                    </button>
                    <span className={`text-sm transition ${
                      isDone ? "text-slate-500 line-through" : "text-slate-200"
                    }`}>
                      {topic}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
// Note: typo text-slate-250 -> text-slate-350 or text-slate-200. I will fix it.
