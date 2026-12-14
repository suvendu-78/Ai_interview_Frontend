import React from "react";
import { Award, TrendingUp } from "lucide-react";
import Sidebar from "./sidebar.jsx";
// /EvaluateInterview
const Performance = ({ onLogout }) => {
  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <Sidebar onLogout={onLogout} />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 p-5 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Performance</h1>

            <p className="text-slate-500 mt-2">
              Review your interview performance.
            </p>
          </div>

          {/* PERFORMANCE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <Award className="text-amber-500 mb-4" size={28} />

              <p className="text-sm text-slate-500">Average Score</p>

              <h2 className="text-3xl font-bold mt-2">78%</h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <TrendingUp className="text-green-600 mb-4" size={28} />

              <p className="text-sm text-slate-500">Best Score</p>

              <h2 className="text-3xl font-bold mt-2">92%</h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <Award className="text-blue-600 mb-4" size={28} />

              <p className="text-sm text-slate-500">Completed Interviews</p>

              <h2 className="text-3xl font-bold mt-2">12</h2>
            </div>
          </div>

          {/* PERFORMANCE SUMMARY */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 mt-6">
            <h2 className="text-lg font-bold mb-4">Performance Summary</h2>

            <p className="text-slate-500">
              Your performance summary will appear here after completing
              interviews.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Performance;
