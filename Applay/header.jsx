// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { ArrowRight, Menu, X } from "lucide-react";

// const Head = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const links = [
//     { name: "Home", path: "/" },
//     { name: "Features", path: "/features" },
//     { name: "How It Works", path: "/about" },
//     { name: "FAQ", path: "/faq" },
//   ];

//   const linkStyle = ({ isActive }) =>
//     `relative py-2 text-[15px] font-medium transition-all duration-200
//     ${
//       isActive
//         ? "text-blue-600 after:absolute after:bottom-[-12px] after:left-0 after:w-full after:h-[2px] after:bg-blue-600"
//         : "text-gray-700 hover:text-black"
//     }`;

//   return (
//     <>
//       <header className="w-full bg-white px-4 md:px-8 py-4">
//         <nav className="max-w-[1400px] mx-auto bg-white border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.07)] rounded-full px-6 md:px-10 h-[76px] flex items-center justify-between">
//           {/* Logo */}
//           <NavLink to="/" className="flex items-center gap-3">
//             <img
//               src="/logo.jpeg"
//               alt="MockInterview Logo"
//               className="h-12 w-12 object-contain"
//             />

//             <h1 className="text-xl md:text-2xl font-bold tracking-tight text-black">
//               Mock<span className="text-blue-600">Interview</span>
//             </h1>
//           </NavLink>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-10">
//             {links.map((link) => (
//               <NavLink key={link.path} to={link.path} className={linkStyle}>
//                 {link.name}
//               </NavLink>
//             ))}
//           </div>

//           {/* Get Started */}
//           <div className="hidden md:block">
//             <NavLink
//               to="/signup"
//               className="bg-black text-white px-6 py-3 rounded-full flex items-center gap-2 text-sm font-semibold hover:bg-gray-800 transition-all duration-200"
//             >
//               Get Started
//               <ArrowRight size={17} />
//             </NavLink>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden text-black p-2"
//             aria-label="Toggle navigation"
//           >
//             {isOpen ? <X size={25} /> : <Menu size={25} />}
//           </button>
//         </nav>

//         {/* Mobile Navigation */}
//         {isOpen && (
//           <div className="md:hidden max-w-[1400px] mx-auto mt-3 p-6 bg-white border border-gray-200 rounded-2xl shadow-lg">
//             <div className="flex flex-col gap-5">
//               {links.map((link) => (
//                 <NavLink
//                   key={link.path}
//                   to={link.path}
//                   onClick={() => setIsOpen(false)}
//                   className={({ isActive }) =>
//                     `font-medium transition ${
//                       isActive
//                         ? "text-blue-600"
//                         : "text-gray-700 hover:text-black"
//                     }`
//                   }
//                 >
//                   {link.name}
//                 </NavLink>
//               ))}

//               <NavLink
//                 to="/signup"
//                 onClick={() => setIsOpen(false)}
//                 className="bg-black text-white px-5 py-3 rounded-full flex items-center justify-center gap-2 font-semibold"
//               >
//                 Get Started
//                 <ArrowRight size={17} />
//               </NavLink>
//             </div>
//           </div>
//         )}
//       </header>
//     </>
//   );
// };

// export default Head;

import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X, UserRound } from "lucide-react";

const API =
  "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview";

const Head = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "How It Works", path: "/about" },
    { name: "FAQ", path: "/faq" },
  ];

  const checkAuth = async () => {
    try {
      const response = await fetch(`${API}/checkAuth`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (response.ok && result.success === true) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error("Authentication check failed:", error);
      setIsLoggedIn(false);
    } finally {
      setCheckingAuth(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, [location.pathname]);

  const linkStyle = ({ isActive }) =>
    `relative py-2 text-[15px] font-medium transition-all duration-200 ${
      isActive
        ? "text-blue-600 after:absolute after:bottom-[-12px] after:left-0 after:w-full after:h-[2px] after:bg-blue-600"
        : "text-gray-700 hover:text-black"
    }`;

  return (
    <header className="w-full bg-white px-4 md:px-8 py-4">
      <nav className="max-w-[1400px] mx-auto bg-white border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.07)] rounded-full px-6 md:px-10 h-[76px] flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3">
          <img
            src="/logo.jpeg"
            alt="MockInterview Logo"
            className="h-12 w-12 object-contain"
          />

          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-black">
            Mock<span className="text-blue-600">Interview</span>
          </h1>
        </NavLink>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkStyle}>
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {!checkingAuth && isLoggedIn && (
            <NavLink
              to="/Dashboard"
              title="My Account"
              className="h-11 w-11 flex items-center justify-center rounded-full border border-gray-200 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all"
            >
              <UserRound size={21} />
            </NavLink>
          )}

          <NavLink
            to={isLoggedIn ? "/Dashboard" : "/signup"}
            className="bg-black text-white px-6 py-3 rounded-full flex items-center gap-2 text-sm font-semibold hover:bg-gray-800 transition-all duration-200"
          >
            {checkingAuth
              ? "Loading..."
              : isLoggedIn
                ? "My Dashboard"
                : "Get Started"}

            <ArrowRight size={17} />
          </NavLink>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-black p-2"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden max-w-[1400px] mx-auto mt-3 p-6 bg-white border border-gray-200 rounded-2xl shadow-lg">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive ? "text-blue-600" : "text-gray-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {!checkingAuth && isLoggedIn && (
              <NavLink
                to="/Dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 text-gray-700 font-medium"
              >
                <UserRound size={20} />
                My Account
              </NavLink>
            )}

            <NavLink
              to={isLoggedIn ? "/Dashboard" : "/signup"}
              onClick={() => setIsOpen(false)}
              className="bg-black text-white px-5 py-3 rounded-full flex items-center justify-center gap-2 font-semibold"
            >
              {checkingAuth
                ? "Loading..."
                : isLoggedIn
                  ? "My Dashboard"
                  : "Get Started"}

              <ArrowRight size={17} />
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Head;
