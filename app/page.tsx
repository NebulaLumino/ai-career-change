"use client";
import { useState } from "react";

export default function Home() {
  const [currentRole, setCurrentRole] = useState("");
  const [salary, setSalary] = useState("");
  const [experience, setExperience] = useState("");
  const [location, setLocation] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Career change impact analysis:\nCurrent Role: ${currentRole}\nCurrent Annual Salary: ${salary}\nYears of Experience: ${experience}\nLocation: ${location}\nTarget Role: ${targetRole}`,
        }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setOutput(d.text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-3xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
            AI Career Change Calculator
          </h1>
          <p className="text-gray-400 text-lg">See the real impact before you make the leap</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Current Role</label>
                <input value={currentRole} onChange={e=>setCurrentRole(e.target.value)} placeholder="e.g. Marketing Manager" className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Annual Salary ($)</label>
                <input value={salary} onChange={e=>setSalary(e.target.value)} placeholder="e.g. 75000" className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Years of Experience</label>
                <select value={experience} onChange={e=>setExperience(e.target.value)} className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500">
                  <option value="">Select</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5-10">5-10 years</option>
                  <option value="10+">10+ years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Location</label>
                <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. New York, NY (or Remote)" className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Target Role</label>
              <input value={targetRole} onChange={e=>setTargetRole(e.target.value)} placeholder="e.g. UX Designer, Data Scientist, Sales Director" className="w-full bg-gray-900/80 border border-gray-600 rounded-lg p-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
            </div>
          </div>

          <button type="submit" disabled={loading || !currentRole || !targetRole} className="w-full py-3 px-6 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
            {loading ? <><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Calculating...</> : "Calculate Career Change Impact"}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm">{error}</div>}
        {output && <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6"><h2 className="text-lg font-semibold text-gray-200 mb-3">Career Change Impact Report</h2><div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div></div>}
      </div>
    </main>
  );
}
