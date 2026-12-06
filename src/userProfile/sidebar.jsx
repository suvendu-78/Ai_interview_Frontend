// import React from "react";
// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Mic,
//   ChartNoAxesColumnIncreasing,
//   Award,
//   Settings,
//   Headset,
//   LogOut,
// } from "lucide-react";

// const Sidebar = ({ onLogout }) => {
//   const navigation = [
//     {
//       name: "Dashboard",
//       path: "/dashboard",
//       icon: LayoutDashboard,
//     },
//     {
//       name: "Mock Interviews",
//       path: "/MockInterviews",
//       icon: Mic,
//     },
//     {
//       name: "My Progress",
//       path: "/Progress",
//       icon: ChartNoAxesColumnIncreasing,
//     },
//     {
//       name: "Performance",
//       path: "/Performance",
//       icon: Award,
//     },
//     {
//       name: "Settings",
//       path: "/Settings",
//       icon: Settings,
//     },
//     {
//       name: "Help & Support",
//       path: "/Support",
//       icon: Headset,
//     },
//   ];

//   return (
//     <aside className="hidden lg:flex w-[305px] shrink-0 bg-white border-r border-slate-200 flex-col min-h-screen">
//       {/* Logo */}
//       <div className="h-[100px] flex items-center px-7 border-b border-slate-100">
//         <NavLink to="/dashboard" className="flex items-center gap-3">
//           <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
//             <Mic className="text-white" size={26} />
//           </div>

//           <span className="text-2xl font-bold tracking-tight">
//             Mock<span className="text-blue-600">Interview</span>
//           </span>
//         </NavLink>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 px-5 py-10 space-y-3">
//         {navigation.map((item) => {
//           const Icon = item.icon;

//           return (
//             <NavLink
//               key={item.name}
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center gap-4 px-5 py-4 rounded-xl text-base font-medium transition ${
//                   isActive
//                     ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600"
//                     : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
//                 }`
//               }
//             >
//               <Icon size={22} />
//               <span>{item.name}</span>
//             </NavLink>
//           );
//         })}
//       </nav>

//       {/* Logout */}
//       <div className="p-5 border-t border-slate-100">
//         <button
//           type="button"
//           onClick={onLogout}
//           className="w-full flex items-center gap-4 px-5 py-4 text-base font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
//         >
//           <LogOut size={22} />
//           Logout
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  LayoutDashboard,
  Mic,
  ChartNoAxesColumnIncreasing,
  Award,
  Settings,
  Headset,
  LogOut,
} from "lucide-react";

const Sidebar = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await fetch(
        "https://ai-intreview-a949n5z11-suvendubehera198-1087s-projects.vercel.app/api/v1/mock_interview/Logout",
        {
          method: "POST",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (response.ok && result.success) {
        if (onLogout) onLogout();

        await Swal.fire({
          icon: "success",
          title: "Logged Out!",
          text: "You have been logged out successfully.",
          confirmButtonColor: "#2563eb",
        });

        navigate("/");
      } else {
        Swal.fire("Error", result.message || "Logout failed", "error");
      }
    } catch (error) {
      console.log("Logout Error:", error);
      Swal.fire("Error", "Unable to logout. Please try again.", "error");
    }
  };

  const navigation = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Mock Interviews", path: "/MockInterviews", icon: Mic },
    {
      name: "My Progress",
      path: "/Progress",
      icon: ChartNoAxesColumnIncreasing,
    },
    { name: "Performance", path: "/Performance", icon: Award },
    { name: "Settings", path: "/Settings", icon: Settings },
    { name: "Help & Support", path: "/Support", icon: Headset },
  ];

  return (
    <aside className="hidden lg:flex w-[305px] shrink-0 bg-white border-r border-slate-200 flex-col min-h-screen">
      <div className="h-[100px] flex items-center px-7 border-b border-slate-100">
        <NavLink to="/dashboard" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
            <Mic className="text-white" size={26} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            Mock<span className="text-blue-600">Interview</span>
          </span>
        </NavLink>
      </div>

      <nav className="flex-1 px-5 py-10 space-y-3">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-4 rounded-xl text-base font-medium transition ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }`
              }
            >
              <Icon size={22} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-5 border-t border-slate-100">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-5 py-4 text-base font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
        >
          <LogOut size={22} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
