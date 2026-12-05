import React from "react";
import { Search, Mic, Play } from "lucide-react";
import Sidebar from "./sidebar.jsx";

const MockInterviews = ({ onLogout }) => {
  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <Sidebar onLogout={onLogout} />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 p-5 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Mock Interviews</h1>

            <p className="text-slate-500 mt-2">
              Practice interviews and improve your skills.
            </p>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                placeholder="Search interviews..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 pl-12 pr-4 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* INTERVIEW CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[
              "Frontend Developer",
              "Full Stack Developer",
              "JavaScript Developer",
            ].map((title) => (
              <div
                key={title}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                  <Mic size={24} />
                </div>

                <h2 className="font-bold text-lg">{title}</h2>

                <p className="text-sm text-slate-500 mt-2">
                  Practice your technical interview questions.
                </p>

                <button
                  type="button"
                  className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold flex items-center justify-center gap-2"
                >
                  <Play size={17} />
                  Start Interview
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MockInterviews;
