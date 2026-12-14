// import React, { useEffect, useState } from "react";
// import { NavLink, useLocation } from "react-router-dom";
// import Sidebar from "./sidebar.jsx";

// import {
//   Mic,
//   ChartNoAxesColumnIncreasing,
//   Award,
//   Search,
//   Bell,
//   Camera,
//   Pencil,
//   Play,
//   Clock,
//   ChevronRight,
//   Mail,
//   CalendarDays,
//   CirclePlay,
//   Menu,
// } from "lucide-react";

// const Dashboard = ({
//   user: initialUser,
//   stats,
//   interviews = [],
//   progress = [],
//   onEditProfile,
//   onStartInterview,
//   onLogout,
// }) => {
//   const [info, setInfo] = useState(initialUser || null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const location = useLocation();

//   const email = location?.state?.email || initialUser?.email;
//   const userdata = location?.state?.userdata;

//   // FETCH USER DATA
//   useEffect(() => {
//     let isMounted = true;

//     const data1 = async () => {
//       try {
//         if (!email) {
//           throw new Error("User email not found");
//         }

//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview/userdata",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({ email }),
//           },
//         );

//         if (!response.ok) {
//           throw new Error(`Failed to fetch user data: ${response.status}`);
//         }

//         const result = await response.json();

//         console.log("User API Response:", result);

//         if (isMounted) {
//           // Adjust this according to your backend response.
//           const fetchedUser = result?.user || result?.data || result;

//           setInfo(fetchedUser);
//         }
//       } catch (err) {
//         console.error("User data error:", err);

//         if (isMounted) {
//           setError(err.message);
//         }
//       } finally {
//         if (isMounted) {
//           setLoading(false);
//         }
//       }
//     };

//     data1();

//     return () => {
//       isMounted = false;
//     };
//   }, [email]);

//   // USE FETCHED USER DATA
//   const user = info || userdata || initialUser || {};

//   const displayName = user?.fullName || "Your Account";

//   // FORMAT DATE
//   const formatDate = (date) => {
//     if (!date) return "Date unavailable";

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//       return "Date unavailable";
//     }

//     return parsedDate.toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // FORMAT TIME
//   const formatTime = (date) => {
//     if (!date) return "";

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//       return "";
//     }

//     return parsedDate.toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   // GET INITIALS
//   const getInitials = (name) => {
//     if (!name) return "U";

//     return name
//       .trim()
//       .split(/\s+/)
//       .slice(0, 2)
//       .map((part) => part[0])
//       .join("")
//       .toUpperCase();
//   };

//   // PROGRESS CHART
//   const chartPoints = progress
//     .map((item, index) => {
//       const score = Number(item.score);

//       if (!Number.isFinite(score)) return null;

//       const x =
//         progress.length === 1 ? 50 : (index / (progress.length - 1)) * 280 + 10;

//       const y = 100 - Math.max(0, Math.min(100, score));

//       return `${x},${y}`;
//     })
//     .filter(Boolean)
//     .join(" ");

//   return (
//     <div className="min-h-screen bg-[#f8f9fc] text-slate-900">
//       <div className="flex min-h-screen">
//         {/* SIDEBAR */}
//         <Sidebar onLogout={onLogout} />

//         {/* MAIN CONTENT */}
//         <main className="flex-1 min-w-0">
//           {/* TOPBAR */}
//           <header className="h-[80px] bg-white border-b border-slate-200 px-5 md:px-8 flex items-center justify-between gap-4">
//             <div className="flex items-center gap-3 w-full max-w-[480px]">
//               <button className="lg:hidden text-slate-600">
//                 <Menu size={23} />
//               </button>

//               <div className="relative w-full">
//                 <Search
//                   size={19}
//                   className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
//                 />

//                 <input
//                   type="search"
//                   placeholder="Search mock interviews..."
//                   className="w-full bg-slate-50 border border-slate-200 rounded-full py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500"
//                 />
//               </div>
//             </div>

//             <div className="flex items-center gap-5">
//               <button
//                 type="button"
//                 aria-label="Notifications"
//                 className="text-slate-500 hover:text-blue-600"
//               >
//                 <Bell size={21} />
//               </button>

//               <div className="flex items-center gap-3">
//                 {user?.avatarUrl ? (
//                   <img
//                     src={user.avatarUrl}
//                     alt={displayName}
//                     className="w-10 h-10 rounded-full object-cover"
//                   />
//                 ) : (
//                   <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold">
//                     {getInitials(user?.fullName)}
//                   </div>
//                 )}

//                 <span className="hidden sm:block text-sm font-semibold">
//                   {displayName}
//                 </span>
//               </div>
//             </div>
//           </header>

//           {/* PAGE CONTENT */}
//           <div className="p-5 md:p-8">
//             {/* LOADING */}
//             {loading && (
//               <div className="mb-5 text-sm text-blue-600">
//                 Loading your profile...
//               </div>
//             )}

//             {/* ERROR */}
//             {error && (
//               <div className="mb-5 bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-sm">
//                 {error}
//               </div>
//             )}

//             {/* WELCOME */}
//             <section className="mb-8">
//               <p className="text-slate-500 text-sm mb-1">Welcome back,</p>

//               <h1 className="text-2xl md:text-3xl font-bold">{displayName}</h1>

//               <p className="text-slate-500 mt-2">
//                 Let's continue your preparation journey.
//               </p>
//             </section>

//             {/* PROFILE + STATS */}
//             <section className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-5 mb-6">
//               {/* PROFILE CARD */}
//               <div className="bg-white border border-slate-200 rounded-xl p-6">
//                 <div className="flex flex-col items-center text-center">
//                   <div className="relative mb-4">
//                     {user?.avatarUrl ? (
//                       <img
//                         src={user.avatarUrl}
//                         alt={displayName}
//                         className="w-28 h-28 rounded-full object-cover border-4 border-slate-100"
//                       />
//                     ) : (
//                       <div className="w-28 h-28 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-3xl font-bold border-4 border-slate-100">
//                         {getInitials(user?.fullName)}
//                       </div>
//                     )}

//                     <button
//                       onClick={onEditProfile}
//                       aria-label="Change profile photo"
//                       className="absolute bottom-0 right-0 w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center border-2 border-white hover:bg-blue-700"
//                     >
//                       <Camera size={16} />
//                     </button>
//                   </div>

//                   <h2 className="text-lg font-bold">{displayName}</h2>

//                   {user?.role && (
//                     <p className="text-sm text-blue-600 mt-1">{user.role}</p>
//                   )}
//                 </div>

//                 <div className="border-t border-slate-100 mt-5 pt-5 space-y-4">
//                   {user?.email && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600 break-all">
//                       <Mail size={18} className="shrink-0 text-slate-400" />
//                       {user.email}
//                     </div>
//                   )}

//                   {user?.createdAt && (
//                     <div className="flex items-center gap-3 text-sm text-slate-600">
//                       <CalendarDays
//                         size={18}
//                         className="shrink-0 text-slate-400"
//                       />
//                       Joined {formatDate(user.createdAt)}
//                     </div>
//                   )}
//                 </div>

//                 <button
//                   onClick={onEditProfile}
//                   className="mt-6 w-full border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg py-3 text-sm font-semibold flex items-center justify-center gap-2 transition"
//                 >
//                   <Pencil size={16} />
//                   Edit Profile
//                 </button>
//               </div>

//               {/* STATISTICS */}
//               <div className="flex flex-col gap-5">
//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                   <StatCard
//                     title="Total Interviews"
//                     value={stats?.totalInterviews}
//                     icon={Play}
//                     iconStyle="bg-blue-50 text-blue-600"
//                   />

//                   <StatCard
//                     title="Average Score"
//                     value={
//                       stats?.averageScore != null
//                         ? `${stats.averageScore}%`
//                         : undefined
//                     }
//                     icon={ChartNoAxesColumnIncreasing}
//                     iconStyle="bg-violet-50 text-violet-600"
//                   />

//                   <StatCard
//                     title="Current Level"
//                     value={stats?.level}
//                     icon={Award}
//                     iconStyle="bg-amber-50 text-amber-600"
//                   />
//                 </div>

//                 {/* RECENT INTERVIEWS */}
//                 <div className="bg-white border border-slate-200 rounded-xl p-5 flex-1">
//                   <div className="flex items-center justify-between mb-5">
//                     <h2 className="font-bold text-lg">Recent Interviews</h2>

//                     <NavLink
//                       to="/mock-interviews"
//                       className="text-blue-600 text-sm font-semibold flex items-center gap-1"
//                     >
//                       View All <ChevronRight size={17} />
//                     </NavLink>
//                   </div>

//                   {interviews.length > 0 ? (
//                     <div className="divide-y divide-slate-100">
//                       {interviews.slice(0, 4).map((interview) => (
//                         <div
//                           key={interview.id}
//                           className="py-4 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
//                         >
//                           <div className="flex items-center gap-3 min-w-0">
//                             <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
//                               <CirclePlay size={22} />
//                             </div>

//                             <div className="min-w-0">
//                               <h3 className="text-sm font-semibold truncate">
//                                 {interview.title}
//                               </h3>

//                               <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
//                                 <Clock size={13} />
//                                 {formatDate(interview.createdAt)}

//                                 {formatTime(interview.createdAt) &&
//                                   ` · ${formatTime(interview.createdAt)}`}
//                               </p>
//                             </div>
//                           </div>

//                           <div className="flex items-center gap-3">
//                             <span className="text-xs font-medium text-slate-500">
//                               {interview.status || ""}
//                             </span>

//                             {interview.score != null && (
//                               <span className="font-bold text-sm">
//                                 {interview.score}%
//                               </span>
//                             )}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     <EmptyState message="No interviews found yet." />
//                   )}
//                 </div>
//               </div>
//             </section>

//             {/* PROGRESS + QUICK ACTION */}
//             <section className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-5">
//               {/* PROGRESS */}
//               <div className="bg-white border border-slate-200 rounded-xl p-6">
//                 <h2 className="font-bold text-lg mb-5">Your Progress</h2>

//                 {stats?.overallScore != null ? (
//                   <div className="flex flex-col sm:flex-row items-center gap-8">
//                     <div
//                       className="w-36 h-36 rounded-full flex items-center justify-center shrink-0"
//                       style={{
//                         background: `conic-gradient(#2563eb ${Math.max(
//                           0,
//                           Math.min(100, Number(stats.overallScore)),
//                         )}%, #e2e8f0 0)`,
//                       }}
//                     >
//                       <div className="w-[118px] h-[118px] rounded-full bg-white flex flex-col items-center justify-center">
//                         <span className="text-3xl font-bold">
//                           {stats.overallScore}%
//                         </span>

//                         <span className="text-xs text-slate-500">
//                           Overall Score
//                         </span>
//                       </div>
//                     </div>

//                     <div className="flex-1 w-full">
//                       {progress.length > 0 ? (
//                         <svg
//                           viewBox="0 0 300 120"
//                           className="w-full h-32 overflow-visible"
//                           role="img"
//                           aria-label="Interview score progress chart"
//                         >
//                           <polyline
//                             points={chartPoints}
//                             fill="none"
//                             stroke="#2563eb"
//                             strokeWidth="3"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                           />

//                           {chartPoints.split(" ").map((point, index) => {
//                             const [cx, cy] = point.split(",");

//                             return (
//                               <circle
//                                 key={index}
//                                 cx={cx}
//                                 cy={cy}
//                                 r="4"
//                                 fill="#2563eb"
//                               />
//                             );
//                           })}
//                         </svg>
//                       ) : (
//                         <p className="text-sm text-slate-400">
//                           Progress history will appear here when available.
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 ) : (
//                   <EmptyState message="Your performance summary will appear after your interviews." />
//                 )}
//               </div>

//               {/* QUICK ACTION */}
//               <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
//                 <div>
//                   <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
//                     <Mic size={23} />
//                   </div>

//                   <h2 className="font-bold text-lg">
//                     Ready for your next interview?
//                   </h2>

//                   <p className="text-sm text-slate-500 mt-2 leading-relaxed">
//                     Start a new mock interview and work on improving your
//                     skills.
//                   </p>
//                 </div>

//                 <button
//                   onClick={onStartInterview}
//                   className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold text-sm flex items-center justify-center gap-2 transition"
//                 >
//                   <Play size={17} />
//                   Start Mock Interview
//                   <ChevronRight size={17} />
//                 </button>
//               </div>
//             </section>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// // REUSABLE STAT CARD
// const StatCard = ({ title, value, icon: Icon, iconStyle }) => (
//   <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
//     <div
//       className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconStyle}`}
//     >
//       <Icon size={23} />
//     </div>

//     <div>
//       <p className="text-2xl font-bold">{value ?? "—"}</p>

//       <p className="text-sm text-slate-500 mt-1">{title}</p>
//     </div>
//   </div>
// );

// // EMPTY STATE
// const EmptyState = ({ message }) => (
//   <div className="py-8 text-center">
//     <p className="text-sm text-slate-400">{message}</p>
//   </div>
// );

// export default Dashboard;

import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Sidebar from "./sidebar.jsx";

import {
  Mic,
  ChartNoAxesColumnIncreasing,
  Award,
  Search,
  Bell,
  Camera,
  Pencil,
  Play,
  Clock,
  ChevronRight,
  Mail,
  CalendarDays,
  CirclePlay,
  LoaderCircle,
} from "lucide-react";

const API =
  "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview";

const Dashboard = ({
  stats,
  interviews = [],
  progress = [],
  onEditProfile,
  onStartInterview,
  onLogout,
}) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH AUTHENTICATED USER
  useEffect(() => {
    let isMounted = true;

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API}/checkAuth`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        // Session expired or user not authenticated
        if (response.status === 401 || response.status === 403) {
          navigate("/login", { replace: true });
          return;
        }

        const result = await response.json();

        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Unable to fetch user details");
        }

        // Handle different common API response structures
        const fetchedUser =
          result?.user ||
          result?.data?.user ||
          result?.data ||
          result?.userdata ||
          null;

        if (!fetchedUser || typeof fetchedUser !== "object") {
          throw new Error("User data not found in server response");
        }

        if (isMounted) {
          setUser(fetchedUser);
        }
      } catch (err) {
        console.error("Dashboard user fetch error:", err);

        if (isMounted) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUser();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // FORMAT TIME
  const formatTime = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return parsedDate.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // GET INITIALS
  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  // PROGRESS CHART
  const chartPoints = progress
    .map((item, index) => {
      const score = Number(item.score);

      if (!Number.isFinite(score)) return null;

      const x =
        progress.length === 1 ? 50 : (index / (progress.length - 1)) * 280 + 10;

      const y = 100 - Math.max(0, Math.min(100, score));

      return `${x},${y}`;
    })
    .filter(Boolean)
    .join(" ");

  // FULL PAGE LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8f9fc]">
        <LoaderCircle size={48} className="animate-spin text-blue-600" />

        <h2 className="mt-5 text-lg font-semibold text-slate-800">
          Loading your dashboard...
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Fetching your account information. Please wait.
        </p>
      </div>
    );
  }

  // ERROR SCREEN
  if (error || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8f9fc] px-5">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center max-w-md w-full">
          <h2 className="text-xl font-bold text-red-600">
            Unable to load your account
          </h2>

          <p className="mt-3 text-sm text-red-500">
            {error || "User information is unavailable."}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700"
          >
            Try Again
          </button>

          <button
            onClick={() => navigate("/login", { replace: true })}
            className="mt-3 block w-full text-sm text-slate-600 hover:text-blue-600"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  const displayName = user?.fullName || "Your Account";

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-slate-900">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <Sidebar onLogout={onLogout} />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0">
          {/* TOPBAR */}
          <header className="h-[80px] bg-white border-b border-slate-200 px-5 md:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full max-w-[480px]">
              <div className="relative w-full">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="search"
                  placeholder="Search mock interviews..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-full py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-5">
              <button
                type="button"
                aria-label="Notifications"
                className="text-slate-500 hover:text-blue-600"
              >
                <Bell size={21} />
              </button>

              <div className="flex items-center gap-3">
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={displayName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold">
                    {getInitials(user?.fullName)}
                  </div>
                )}

                <span className="hidden sm:block text-sm font-semibold">
                  {displayName}
                </span>
              </div>
            </div>
          </header>

          {/* PAGE CONTENT */}
          <div className="p-5 md:p-8">
            {/* WELCOME */}
            <section className="mb-8">
              <p className="text-slate-500 text-sm mb-1">Welcome back,</p>

              <h1 className="text-2xl md:text-3xl font-bold">{displayName}</h1>

              <p className="text-slate-500 mt-2">
                Let's continue your preparation journey.
              </p>
            </section>

            {/* PROFILE + STATS */}
            <section className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-5 mb-6">
              {/* PROFILE CARD */}
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={displayName}
                        className="w-28 h-28 rounded-full object-cover border-4 border-slate-100"
                      />
                    ) : (
                      <div className="w-28 h-28 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-3xl font-bold border-4 border-slate-100">
                        {getInitials(user?.fullName)}
                      </div>
                    )}

                    <button
                      onClick={onEditProfile}
                      aria-label="Change profile photo"
                      className="absolute bottom-0 right-0 w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center border-2 border-white hover:bg-blue-700"
                    >
                      <Camera size={16} />
                    </button>
                  </div>

                  <h2 className="text-lg font-bold">{displayName}</h2>

                  {user?.role && (
                    <p className="text-sm text-blue-600 mt-1">{user.role}</p>
                  )}
                </div>

                <div className="border-t border-slate-100 mt-5 pt-5 space-y-4">
                  {user?.email && (
                    <div className="flex items-center gap-3 text-sm text-slate-600 break-all">
                      <Mail size={18} className="shrink-0 text-slate-400" />
                      {user.email}
                    </div>
                  )}

                  {user?.createdAt && (
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <CalendarDays
                        size={18}
                        className="shrink-0 text-slate-400"
                      />
                      Joined {formatDate(user.createdAt)}
                    </div>
                  )}
                </div>

                <button
                  onClick={onEditProfile}
                  className="mt-6 w-full border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg py-3 text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              </div>

              {/* STATISTICS */}
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <StatCard
                    title="Total Interviews"
                    value={stats?.totalInterviews}
                    icon={Play}
                    iconStyle="bg-blue-50 text-blue-600"
                  />

                  <StatCard
                    title="Average Score"
                    value={
                      stats?.averageScore != null
                        ? `${stats.averageScore}%`
                        : undefined
                    }
                    icon={ChartNoAxesColumnIncreasing}
                    iconStyle="bg-violet-50 text-violet-600"
                  />

                  <StatCard
                    title="Current Level"
                    value={stats?.level}
                    icon={Award}
                    iconStyle="bg-amber-50 text-amber-600"
                  />
                </div>

                {/* RECENT INTERVIEWS */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-bold text-lg">Recent Interviews</h2>

                    <NavLink
                      to="/mock-interviews"
                      className="text-blue-600 text-sm font-semibold flex items-center gap-1"
                    >
                      View All <ChevronRight size={17} />
                    </NavLink>
                  </div>

                  {interviews.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {interviews.slice(0, 4).map((interview) => (
                        <div
                          key={interview.id}
                          className="py-4 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                              <CirclePlay size={22} />
                            </div>

                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold truncate">
                                {interview.title}
                              </h3>

                              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                <Clock size={13} />
                                {formatDate(interview.createdAt)}
                                {formatTime(interview.createdAt) &&
                                  ` · ${formatTime(interview.createdAt)}`}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium text-slate-500">
                              {interview.status || ""}
                            </span>

                            {interview.score != null && (
                              <span className="font-bold text-sm">
                                {interview.score}%
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState message="No interviews found yet." />
                  )}
                </div>
              </div>
            </section>

            {/* PROGRESS + QUICK ACTION */}
            <section className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-5">
              {/* PROGRESS */}
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="font-bold text-lg mb-5">Your Progress</h2>

                {stats?.overallScore != null ? (
                  <div className="flex flex-col sm:flex-row items-center gap-8">
                    <div
                      className="w-36 h-36 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: `conic-gradient(#2563eb ${Math.max(
                          0,
                          Math.min(100, Number(stats.overallScore)),
                        )}%, #e2e8f0 0)`,
                      }}
                    >
                      <div className="w-[118px] h-[118px] rounded-full bg-white flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold">
                          {stats.overallScore}%
                        </span>

                        <span className="text-xs text-slate-500">
                          Overall Score
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 w-full">
                      {chartPoints ? (
                        <svg
                          viewBox="0 0 300 120"
                          className="w-full h-32 overflow-visible"
                          role="img"
                          aria-label="Interview score progress chart"
                        >
                          <polyline
                            points={chartPoints}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />

                          {chartPoints.split(" ").map((point, index) => {
                            const [cx, cy] = point.split(",");

                            return (
                              <circle
                                key={index}
                                cx={cx}
                                cy={cy}
                                r="4"
                                fill="#2563eb"
                              />
                            );
                          })}
                        </svg>
                      ) : (
                        <p className="text-sm text-slate-400">
                          Progress history will appear here when available.
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <EmptyState message="Your performance summary will appear after your interviews." />
                )}
              </div>

              {/* QUICK ACTION */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Mic size={23} />
                  </div>

                  <h2 className="font-bold text-lg">
                    Ready for your next interview?
                  </h2>

                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    Start a new mock interview and work on improving your
                    skills.
                  </p>
                </div>

                <button
                  onClick={onStartInterview}
                  className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Play size={17} />
                  Start Mock Interview
                  <ChevronRight size={17} />
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

// REUSABLE STAT CARD
const StatCard = ({ title, value, icon: Icon, iconStyle }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
    <div
      className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconStyle}`}
    >
      <Icon size={23} />
    </div>

    <div>
      <p className="text-2xl font-bold">{value ?? "—"}</p>

      <p className="text-sm text-slate-500 mt-1">{title}</p>
    </div>
  </div>
);

// EMPTY STATE
const EmptyState = ({ message }) => (
  <div className="py-8 text-center">
    <p className="text-sm text-slate-400">{message}</p>
  </div>
);

export default Dashboard;
