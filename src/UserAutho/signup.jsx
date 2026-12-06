// import React, { useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   User,
//   Mail,
//   Lock,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   Zap,
//   ChartNoAxesColumnIncreasing,
//   Trophy,
// } from "lucide-react";

// const Signup = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // Input References
//   const nameRef = useRef(null);
//   const emailRef = useRef(null);
//   const passwordRef = useRef(null);
//   const confirmPasswordRef = useRef(null);
//   const termsRef = useRef(null);

//   // Form Submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const fullName = nameRef.current.value.trim();
//     const email = emailRef.current.value.trim();
//     const password = passwordRef.current.value;
//     const confirmPassword = confirmPasswordRef.current.value;
//     const terms = termsRef.current.checked;

//     if (!fullName || !email || !password || !confirmPassword) {
//       alert("Please fill all fields");
//       return;
//     }

//     if (password !== confirmPassword) {
//       alert("Password and Confirm Password do not match");
//       return;
//     }

//     if (!terms) {
//       alert("Please accept Terms and Conditions");
//       return;
//     }

//     const signupData = {
//       fullName,
//       email,
//       password,
//     };

//     const response = await fetch(
//       "http://localhost:8000/api/v1/mock_interview/signup",
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(signupData),
//       },
//     );
//     console.log("Signup Data:", signupData);

// if(!response.ok)
// {
// console.log("signup failed")
// }

//     // Connect your signup API here
//   };

//   return (
//     <div className="min-h-screen bg-[#f5f7fc] px-4 py-5 md:px-8">
//       <main className="max-w-[1400px] mx-auto grid lg:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.07)] border border-gray-100 min-h-[780px]">
//         {/* Left Hero Section */}
//         <section
//           className="relative min-h-[520px] lg:min-h-full bg-cover bg-center flex items-center"
//           style={{
//             backgroundImage:
//               "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85')",
//           }}
//         >
//           <div className="absolute inset-0 bg-gradient-to-br from-[#07152f]/95 via-[#07152f]/85 to-[#061b43]/75" />

//           <div
//             className="absolute top-0 left-0 w-52 h-40 bg-blue-600/70"
//             style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
//           />

//           <div
//             className="absolute bottom-0 right-0 w-64 h-32 bg-blue-600/50"
//             style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
//           />

//           <div className="relative z-10 p-8 md:p-14 lg:p-12 xl:p-16 text-white">
//             <div className="mb-12">
//               <span className="text-blue-300 text-sm font-semibold tracking-widest uppercase">
//                 Your Career Starts Here
//               </span>
//             </div>

//             <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.15] mb-7">
//               Ace Your
//               <br />
//               Interviews with
//               <br />
//               <span className="text-blue-400">AI Confidence</span>
//             </h2>

//             <p className="text-gray-300 text-lg md:text-xl mb-10">
//               Practice. Improve. Get Hired.
//             </p>

//             <div className="space-y-6">
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
//                   <Zap size={23} className="text-blue-300" />
//                 </div>
//                 <span className="font-medium text-lg">
//                   AI-Powered Mock Interviews
//                 </span>
//               </div>

//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
//                   <ChartNoAxesColumnIncreasing
//                     size={23}
//                     className="text-blue-300"
//                   />
//                 </div>
//                 <span className="font-medium text-lg">
//                   Instant Performance Feedback
//                 </span>
//               </div>

//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
//                   <Trophy size={23} className="text-blue-300" />
//                 </div>
//                 <span className="font-medium text-lg">Track Your Progress</span>
//               </div>
//             </div>

//             <div className="mt-14 border-l-2 border-blue-500 pl-5">
//               <p className="text-gray-300 italic">
//                 "The best way to predict your future is to prepare for it."
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Right Signup Form */}
//         <section className="relative flex items-center justify-center px-6 py-12 md:px-12 lg:px-14 xl:px-16">
//           {/* Decorative Dots */}
//           <div className="absolute top-8 right-8 grid grid-cols-5 gap-3 opacity-50">
//             {Array.from({ length: 25 }).map((_, i) => (
//               <span key={i} className="w-2 h-2 rounded-full bg-blue-200" />
//             ))}
//           </div>

//           <div className="w-full max-w-[510px] relative z-10">
//             <div className="mb-8">
//               <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-5">
//                 Create Account
//               </span>

//               <h2 className="text-3xl md:text-4xl font-bold text-gray-950 mb-3">
//                 Get Started for Free
//               </h2>

//               <p className="text-gray-500 text-base md:text-lg">
//                 Join MockInterview and begin your journey to success.
//               </p>
//             </div>

//             {/* Google Signup */}
//             <button
//               type="button"
//               className="w-full border border-gray-300 hover:border-blue-400 hover:bg-blue-50/30 rounded-xl py-4 flex items-center justify-center gap-3 font-semibold text-gray-800 transition"
//             >
//               <span className="text-2xl font-bold text-blue-600">G</span>
//               Continue with Google
//             </button>

//             {/* Divider */}
//             <div className="flex items-center gap-5 my-7">
//               <div className="h-px bg-gray-200 flex-1" />
//               <span className="text-gray-500 text-sm">OR</span>
//               <div className="h-px bg-gray-200 flex-1" />
//             </div>

//             {/* Signup Form */}
//             <form onSubmit={handleSubmit} className="space-y-4">
//               {/* Full Name */}
//               <div className="relative">
//                 <User
//                   className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
//                   size={20}
//                 />
//                 <input
//                   ref={nameRef}
//                   type="text"
//                   placeholder="Full Name"
//                   required
//                   className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-5 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
//                 />
//               </div>

//               {/* Email */}
//               <div className="relative">
//                 <Mail
//                   className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
//                   size={20}
//                 />
//                 <input
//                   ref={emailRef}
//                   type="email"
//                   placeholder="Email Address"
//                   required
//                   className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-5 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
//                 />
//               </div>

//               {/* Password */}
//               <div className="relative">
//                 <Lock
//                   className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
//                   size={20}
//                 />
//                 <input
//                   ref={passwordRef}
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Password"
//                   required
//                   className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-14 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
//                 >
//                   {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//                 </button>
//               </div>

//               {/* Confirm Password */}
//               <div className="relative">
//                 <Lock
//                   className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
//                   size={20}
//                 />
//                 <input
//                   ref={confirmPasswordRef}
//                   type={showConfirmPassword ? "text" : "password"}
//                   placeholder="Confirm Password"
//                   required
//                   className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-14 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
//                 >
//                   {showConfirmPassword ? (
//                     <EyeOff size={20} />
//                   ) : (
//                     <Eye size={20} />
//                   )}
//                 </button>
//               </div>

//               {/* Terms */}
//               <label className="flex items-start gap-3 text-sm text-gray-600 pt-2 cursor-pointer">
//                 <input
//                   ref={termsRef}
//                   type="checkbox"
//                   required
//                   className="w-5 h-5 mt-0.5 accent-blue-600"
//                 />
//                 <span>
//                   I agree to the{" "}
//                   <Link to="/terms" className="text-blue-600 underline">
//                     Terms of Service
//                   </Link>{" "}
//                   and{" "}
//                   <Link to="/privacy" className="text-blue-600 underline">
//                     Privacy Policy
//                   </Link>
//                 </span>
//               </label>

//               {/* Submit */}
//               <button
//                 type="submit"
//                 className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-600/20 mt-3"
//               >
//                 Create Account
//                 <ArrowRight size={20} />
//               </button>
//             </form>

//             {/* Login Link */}
//             <p className="text-center text-gray-500 mt-8">
//               Already have an account?{" "}
//               <Link
//                 to="/login"
//                 className="text-blue-600 font-semibold hover:underline"
//               >
//                 Sign In
//               </Link>
//             </p>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default Signup;

import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Zap,
  ChartNoAxesColumnIncreasing,
  Trophy,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  const navigate = useNavigate();

  // Input References
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const termsRef = useRef(null);

  // Show Custom Popup
  const showPopup = (message, type) => {
    setPopup({
      show: true,
      message,
      type,
    });
  };

  // Close Popup
  const handlePopupClose = () => {
    const isSuccess = popup.type === "success";

    setPopup({
      show: false,
      message: "",
      type: "",
    });

    if (isSuccess) {
      navigate("/login");
    }
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;
    const confirmPassword = confirmPasswordRef.current.value;
    const terms = termsRef.current.checked;

    // Validation
    if (!fullName || !email || !password || !confirmPassword) {
      showPopup("Please fill all fields.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showPopup("Password and Confirm Password do not match.", "error");
      return;
    }

    if (!terms) {
      showPopup("Please accept Terms and Conditions.", "error");
      return;
    }

    const signupData = {
      fullName,
      email,
      password,
    };

    try {
      const response = await fetch(
        "https://ai-intreview-a949n5z11-suvendubehera198-1087s-projects.vercel.app/api/v1/mock_interview/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(signupData),
        },
      );

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        showPopup("Signup successful! Please login to continue.", "success");
      } else {
        showPopup(data.message || "Signup failed. Please try again.", "error");
      }
    } catch (error) {
      console.log("Signup Error:", error);

      showPopup("Server error! Please try again later.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fc] px-4 py-5 md:px-8">
      <main className="max-w-[1400px] mx-auto grid lg:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.07)] border border-gray-100 min-h-[780px]">
        {/* Left Hero Section */}
        <section
          className="relative min-h-[520px] lg:min-h-full bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#07152f]/95 via-[#07152f]/85 to-[#061b43]/75" />

          <div
            className="absolute top-0 left-0 w-52 h-40 bg-blue-600/70"
            style={{
              clipPath: "polygon(0 0, 100% 0, 0 100%)",
            }}
          />

          <div
            className="absolute bottom-0 right-0 w-64 h-32 bg-blue-600/50"
            style={{
              clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
            }}
          />

          <div className="relative z-10 p-8 md:p-14 lg:p-12 xl:p-16 text-white">
            <div className="mb-12">
              <span className="text-blue-300 text-sm font-semibold tracking-widest uppercase">
                Your Career Starts Here
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.15] mb-7">
              Ace Your
              <br />
              Interviews with
              <br />
              <span className="text-blue-400">AI Confidence</span>
            </h2>

            <p className="text-gray-300 text-lg md:text-xl mb-10">
              Practice. Improve. Get Hired.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Zap size={23} className="text-blue-300" />
                </div>

                <span className="font-medium text-lg">
                  AI-Powered Mock Interviews
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <ChartNoAxesColumnIncreasing
                    size={23}
                    className="text-blue-300"
                  />
                </div>

                <span className="font-medium text-lg">
                  Instant Performance Feedback
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Trophy size={23} className="text-blue-300" />
                </div>

                <span className="font-medium text-lg">Track Your Progress</span>
              </div>
            </div>

            <div className="mt-14 border-l-2 border-blue-500 pl-5">
              <p className="text-gray-300 italic">
                "The best way to predict your future is to prepare for it."
              </p>
            </div>
          </div>
        </section>

        {/* Right Signup Form */}
        <section className="relative flex items-center justify-center px-6 py-12 md:px-12 lg:px-14 xl:px-16">
          {/* Decorative Dots */}
          <div className="absolute top-8 right-8 grid grid-cols-5 gap-3 opacity-50">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className="w-2 h-2 rounded-full bg-blue-200" />
            ))}
          </div>

          <div className="w-full max-w-[510px] relative z-10">
            <div className="mb-8">
              <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-5">
                Create Account
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-950 mb-3">
                Get Started for Free
              </h2>

              <p className="text-gray-500 text-base md:text-lg">
                Join MockInterview and begin your journey to success.
              </p>
            </div>

            {/* Google Signup */}
            <button
              type="button"
              className="w-full border border-gray-300 hover:border-blue-400 hover:bg-blue-50/30 rounded-xl py-4 flex items-center justify-center gap-3 font-semibold text-gray-800 transition"
            >
              <span className="text-2xl font-bold text-blue-600">G</span>
              Continue with Google
            </button>

            {/* Divider */}
            <div className="flex items-center gap-5 my-7">
              <div className="h-px bg-gray-200 flex-1" />

              <span className="text-gray-500 text-sm">OR</span>

              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="relative">
                <User
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                  size={20}
                />

                <input
                  ref={nameRef}
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-5 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                  size={20}
                />

                <input
                  ref={emailRef}
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-5 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                  size={20}
                />

                <input
                  ref={passwordRef}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-14 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <Lock
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                  size={20}
                />

                <input
                  ref={confirmPasswordRef}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  required
                  className="w-full border border-gray-200 rounded-xl py-4 pl-14 pr-14 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 text-sm text-gray-600 pt-2 cursor-pointer">
                <input
                  ref={termsRef}
                  type="checkbox"
                  required
                  className="w-5 h-5 mt-0.5 accent-blue-600"
                />

                <span>
                  I agree to the{" "}
                  <Link to="/terms" className="text-blue-600 underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-blue-600 underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-600/20 mt-3"
              >
                Create Account
                <ArrowRight size={20} />
              </button>
            </form>

            {/* Login Link */}
            <p className="text-center text-gray-500 mt-8">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </section>
      </main>

      {/* CUSTOM POPUP */}
      {popup.show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white w-full max-w-sm rounded-2xl p-8 text-center shadow-2xl animate-in zoom-in duration-200">
            {/* Popup Icon */}
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-5 ${
                popup.type === "success"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {popup.type === "success" ? (
                <CheckCircle2 size={38} />
              ) : (
                <XCircle size={38} />
              )}
            </div>

            {/* Popup Heading */}
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {popup.type === "success" ? "Success!" : "Oops!"}
            </h2>

            {/* Popup Message */}
            <p className="text-gray-500 mb-7">{popup.message}</p>

            {/* Popup Button */}
            <button
              type="button"
              onClick={handlePopupClose}
              className={`w-full py-3 rounded-xl text-white font-semibold transition ${
                popup.type === "success"
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;
