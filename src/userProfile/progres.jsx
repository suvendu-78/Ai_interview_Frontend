import React from "react";
import { ChartNoAxesColumnIncreasing, Target } from "lucide-react";

import Sidebar from "./sidebar.jsx";

const Progress = ({ onLogout }) => {
  const progressData = [
    { name: "Technical Skills", score: 75 },
    { name: "Communication", score: 60 },
    { name: "Problem Solving", score: 85 },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <Sidebar onLogout={onLogout} />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 p-5 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">My Progress</h1>

            <p className="text-slate-500 mt-2">
              Track your interview preparation progress.
            </p>
          </div>

          {/* PROGRESS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <ChartNoAxesColumnIncreasing className="text-blue-600" />
                <h2 className="font-semibold">Overall Progress</h2>
              </div>

              <p className="text-4xl font-bold">73%</p>

              <p className="text-sm text-slate-500 mt-2">
                Keep practicing to improve your score.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Target className="text-violet-600" />
                <h2 className="font-semibold">Weekly Goal</h2>
              </div>

              <p className="text-4xl font-bold">3 / 5</p>

              <p className="text-sm text-slate-500 mt-2">
                Interviews completed this week.
              </p>
            </div>
          </div>

          {/* SKILL PROGRESS */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-bold mb-6">Skill Progress</h2>

            <div className="space-y-6">
              {progressData.map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">{item.name}</span>

                    <span className="text-sm font-semibold">{item.score}%</span>
                  </div>

                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Progress;
