// import { useState, useEffect, useRef } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   ArrowRight,
//   ShieldCheck,
//   RefreshCw,
//   HelpCircle,
//   LockKeyhole,
//   Clock,
//   AlertCircle,
// } from "lucide-react";

// const API =
//   "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview";

// const OTP_DURATION = 300;

// const OTPVerification = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const email = location.state?.email;

//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [timeLeft, setTimeLeft] = useState(0);
//   const [timerActive, setTimerActive] = useState(false);
//   const [otpSent, setOtpSent] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [resending, setResending] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const inputRefs = useRef([]);
//   const initialized = useRef(false);

//   const isExpired = otpSent && timeLeft <= 0;

//   // Format timer
//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const remainingSeconds = seconds % 60;

//     return `${String(minutes).padStart(2, "0")}:${String(
//       remainingSeconds,
//     ).padStart(2, "0")}`;
//   };

//   // Generate OTP
//   const generateOTP = async () => {
//     setError("");
//     setMessage("");
//     setTimerActive(false);
//     setTimeLeft(0);
//     setOtpSent(false);

//     try {
//       const response = await fetch(`${API}/otpgen`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email }),
//       });

//       const data = await response.json();

//       if (!response.ok || data.success === false) {
//         throw new Error(data.message || "Failed to send OTP");
//       }

//       setOtp(["", "", "", "", "", ""]);

//       setTimeLeft(OTP_DURATION);
//       setOtpSent(true);
//       setTimerActive(true);

//       setMessage("OTP sent successfully to your email.");

//       setTimeout(() => {
//         inputRefs.current[0]?.focus();
//       }, 100);
//     } catch (err) {
//       setError(err.message || "Failed to send OTP");
//     }
//   };

//   // Generate OTP when page loads
//   useEffect(() => {
//     if (!email) {
//       navigate("/login", { replace: true });
//       return;
//     }

//     if (initialized.current) return;

//     initialized.current = true;

//     generateOTP();
//   }, [email]);

//   // OTP countdown timer
//   useEffect(() => {
//     if (!timerActive) return;

//     const timer = setInterval(() => {
//       setTimeLeft((previousTime) => {
//         if (previousTime <= 1) {
//           return 0;
//         }

//         return previousTime - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [timerActive]);

//   // Detect OTP expiry
//   useEffect(() => {
//     if (timeLeft === 0 && timerActive) {
//       setTimerActive(false);
//       setError("OTP expired. Please request a new OTP.");
//       setMessage("");
//     }
//   }, [timeLeft, timerActive]);

//   // Handle OTP input
//   const handleChange = (value, index) => {
//     if (!/^\d*$/.test(value) || isExpired || !otpSent) return;

//     const updatedOtp = [...otp];

//     updatedOtp[index] = value.slice(-1);

//     setOtp(updatedOtp);
//     setError("");
//     setMessage("");

//     if (value && index < 5) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   // Handle paste OTP
//   const handlePaste = (e) => {
//     e.preventDefault();

//     if (isExpired || !otpSent) return;

//     const pastedValue = e.clipboardData
//       .getData("text")
//       .replace(/\D/g, "")
//       .slice(0, 6);

//     if (!pastedValue) return;

//     const updatedOtp = Array(6).fill("");

//     pastedValue.split("").forEach((digit, index) => {
//       updatedOtp[index] = digit;
//     });

//     setOtp(updatedOtp);
//     setError("");
//     setMessage("");

//     inputRefs.current[Math.min(pastedValue.length, 5)]?.focus();
//   };

//   // Verify OTP and fetch user data
//   const handleSubmit = async () => {
//     const enteredOTP = otp.join("");

//     // Validate OTP before API requests
//     if (!otpSent || isExpired) {
//       setError("OTP has expired. Please request a new OTP.");
//       return;
//     }

//     if (enteredOTP.length !== 6) {
//       setError("Please enter all 6 digits.");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setMessage("");

//     try {
//       // STEP 1: Verify OTP
//       const verifyResponse = await fetch(`${API}/OTP_Verification`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include",
//         body: JSON.stringify({
//           email,
//           otp: enteredOTP,
//         }),
//       });

//       const verifyData = await verifyResponse.json();

//       if (!verifyResponse.ok || verifyData.success === false) {
//         throw new Error(verifyData.message || "Invalid OTP");
//       }

//       // STEP 2: Fetch user data after successful OTP verification
//       const userResponse = await fetch(`${API}/userdata`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include",
//         body: JSON.stringify({ email }),
//       });

//       const userResult = await userResponse.json();

//       if (!userResponse.ok || userResult.success === false) {
//         throw new Error(userResult.message || "Unable to fetch user data");
//       }

//       const userData = userResult.data;

//       if (!userData) {
//         throw new Error("User data was not returned by the server");
//       }

//       // STEP 3: Stop timer
//       setTimerActive(false);
//       setOtpSent(false);

//       // STEP 4: Navigate to Dashboard with user data
//       navigate("/Dashboard", {
//         state: {
//           email,
//           verified: true,
//           userdata: userData,
//         },
//       });
//     } catch (err) {
//       setError(err.message || "OTP verification failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Resend OTP
//   const handleResend = async () => {
//     if (resending || !isExpired) return;

//     setResending(true);

//     try {
//       await generateOTP();
//     } finally {
//       setResending(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#f4f7ff] px-4 py-8">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between">
//         <h1 className="text-2xl font-bold text-slate-900">
//           Mock<span className="text-blue-600">Interview</span>
//         </h1>

//         <button
//           onClick={() => navigate("/login")}
//           className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
//         >
//           <ArrowLeft size={18} />
//           Back to Login
//         </button>
//       </nav>

//       <div className="mx-auto mt-12 grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-[0_15px_50px_rgba(37,99,235,0.12)] lg:grid-cols-2">
//         {/* Left Section */}
//         <div className="hidden min-h-[600px] items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-12 lg:flex">
//           <div className="text-center">
//             <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-full bg-blue-100">
//               <div className="relative flex h-44 w-32 items-center justify-center rounded-[35px] border-[8px] border-blue-800 bg-white shadow-xl">
//                 <div className="absolute top-3 h-2 w-12 rounded-full bg-blue-800" />

//                 <div className="flex flex-col items-center gap-4">
//                   <ShieldCheck size={65} className="text-blue-600" />

//                   <div className="rounded-xl bg-blue-600 px-4 py-3 text-xl font-bold tracking-widest text-white">
//                     123456
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <h2 className="mt-10 text-3xl font-bold text-slate-900">
//               Secure Your Account
//             </h2>

//             <p className="mx-auto mt-4 max-w-sm leading-7 text-slate-600">
//               Verify your email address to keep your MockInterview account safe
//               and secure.
//             </p>

//             <div className="mt-8 flex items-center justify-center gap-2 text-sm text-blue-700">
//               <LockKeyhole size={17} />
//               Secure email verification
//             </div>

//             <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-blue-200 bg-white/70 p-5">
//               <div className="flex items-center justify-center gap-2 text-blue-700">
//                 <Clock size={20} />
//                 <span className="font-bold">5-Minute OTP Expiry</span>
//               </div>

//               <p className="mt-2 text-sm leading-6 text-slate-600">
//                 Enter your verification code within 5 minutes to complete your
//                 email verification.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-14">
//           <div className="mx-auto w-full max-w-md">
//             <div className="mb-6 flex justify-center">
//               <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50">
//                 <ShieldCheck size={48} className="text-blue-600" />
//               </div>
//             </div>

//             <div className="text-center">
//               <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
//                 OTP Verification
//               </h2>

//               <p className="mt-4 leading-7 text-slate-500">
//                 We've sent a 6-digit verification code to your email address.
//               </p>

//               <p className="mt-2 break-all text-lg font-semibold text-blue-600">
//                 {email}
//               </p>
//             </div>

//             {/* Timer Card */}
//             <div
//               className={`mt-8 flex items-center justify-between gap-3 rounded-2xl border p-4 sm:p-5 ${
//                 !otpSent
//                   ? "border-blue-100 bg-blue-50"
//                   : isExpired
//                     ? "border-red-200 bg-red-50"
//                     : timeLeft <= 60
//                       ? "border-orange-200 bg-orange-50"
//                       : "border-blue-100 bg-blue-50"
//               }`}
//             >
//               <div className="flex items-center gap-3">
//                 {!otpSent || isExpired ? (
//                   <AlertCircle
//                     size={23}
//                     className={`shrink-0 ${
//                       isExpired ? "text-red-600" : "text-blue-600"
//                     }`}
//                   />
//                 ) : (
//                   <Clock
//                     size={23}
//                     className={`shrink-0 ${
//                       timeLeft <= 60 ? "text-orange-600" : "text-blue-600"
//                     }`}
//                   />
//                 )}

//                 <div className="text-left">
//                   <p
//                     className={`font-bold ${
//                       !otpSent
//                         ? "text-blue-700"
//                         : isExpired
//                           ? "text-red-700"
//                           : timeLeft <= 60
//                             ? "text-orange-700"
//                             : "text-blue-800"
//                     }`}
//                   >
//                     {!otpSent
//                       ? "Sending OTP"
//                       : isExpired
//                         ? "OTP Expired"
//                         : "Time Remaining"}
//                   </p>

//                   <p className="mt-1 text-xs text-slate-500">
//                     {!otpSent
//                       ? "Please wait..."
//                       : isExpired
//                         ? "Request a new verification code"
//                         : "Your OTP will expire soon"}
//                   </p>
//                 </div>
//               </div>

//               <span
//                 className={`text-xl font-bold tabular-nums sm:text-2xl ${
//                   !otpSent
//                     ? "text-blue-600"
//                     : isExpired
//                       ? "text-red-600"
//                       : timeLeft <= 60
//                         ? "text-orange-600"
//                         : "text-blue-700"
//                 }`}
//               >
//                 {otpSent ? formatTime(timeLeft) : "--:--"}
//               </span>
//             </div>

//             {/* OTP Inputs */}
//             <div className="mt-10 flex justify-center gap-2 sm:gap-3">
//               {otp.map((digit, index) => (
//                 <input
//                   key={index}
//                   ref={(el) => (inputRefs.current[index] = el)}
//                   type="text"
//                   inputMode="numeric"
//                   autoComplete={index === 0 ? "one-time-code" : "off"}
//                   maxLength={1}
//                   value={digit}
//                   disabled={!otpSent || isExpired || loading}
//                   onChange={(e) => handleChange(e.target.value, index)}
//                   onPaste={handlePaste}
//                   onKeyDown={(e) => {
//                     if (e.key === "Backspace" && !otp[index] && index > 0) {
//                       inputRefs.current[index - 1]?.focus();
//                     }

//                     if (e.key === "ArrowLeft" && index > 0) {
//                       inputRefs.current[index - 1]?.focus();
//                     }

//                     if (e.key === "ArrowRight" && index < 5) {
//                       inputRefs.current[index + 1]?.focus();
//                     }

//                     if (e.key === "Enter") handleSubmit();
//                   }}
//                   className="h-12 w-11 rounded-xl border-2 border-slate-200 bg-white text-center text-xl font-bold text-blue-600 outline-none transition-all focus:border-blue-600 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-60 sm:h-16 sm:w-14"
//                 />
//               ))}
//             </div>

//             {/* Error Message */}
//             {error && (
//               <p className="mt-4 text-center text-sm font-medium text-red-500">
//                 {error}
//               </p>
//             )}

//             {/* Success Message */}
//             {message && (
//               <p className="mt-4 text-center text-sm font-medium text-green-600">
//                 {message}
//               </p>
//             )}

//             {/* Verify Button */}
//             <button
//               onClick={handleSubmit}
//               disabled={
//                 otp.join("").length !== 6 || loading || !otpSent || isExpired
//               }
//               className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {loading ? "Verifying..." : "Verify OTP"}
//               {!loading && <ArrowRight size={20} />}
//             </button>

//             {/* OTP Status */}
//             <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500">
//               <RefreshCw
//                 size={17}
//                 className={timerActive ? "text-blue-600" : "text-red-500"}
//               />

//               {!otpSent ? (
//                 <span>Sending verification code...</span>
//               ) : timerActive ? (
//                 <span>
//                   OTP expires in{" "}
//                   <span className="font-semibold text-blue-600">
//                     {formatTime(timeLeft)}
//                   </span>
//                 </span>
//               ) : (
//                 <span className="font-semibold text-red-500">OTP expired</span>
//               )}
//             </div>

//             {/* Resend OTP */}
//             {isExpired && (
//               <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-600">
//                 <span>Didn't receive the code?</span>

//                 <button
//                   onClick={handleResend}
//                   disabled={resending}
//                   className="font-semibold text-blue-600 hover:text-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   {resending ? "Sending..." : "Resend OTP"}
//                 </button>
//               </div>
//             )}

//             {/* Support */}
//             <div className="mt-8 border-t border-slate-100 pt-6">
//               <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
//                 <HelpCircle size={17} />
//                 <span>Need help? Contact our support team.</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OTPVerification;

import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  HelpCircle,
  LockKeyhole,
  Clock,
  AlertCircle,
} from "lucide-react";

const API =
  "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview";

const OTP_DURATION = 300;

const OTPVerification = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const inputRefs = useRef([]);
  const initialized = useRef(false);

  const isExpired = otpSent && timeLeft <= 0;

  // Format timer
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  // Generate OTP
  const generateOTP = async () => {
    setError("");
    setMessage("");
    setTimerActive(false);
    setTimeLeft(0);
    setOtpSent(false);

    try {
      const response = await fetch(`${API}/otpgen`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to send OTP");
      }

      setOtp(["", "", "", "", "", ""]);
      setTimeLeft(OTP_DURATION);
      setOtpSent(true);
      setTimerActive(true);

      setMessage("OTP sent successfully to your email.");

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } catch (err) {
      setError(err.message || "Failed to send OTP");
    }
  };

  // Generate OTP when page loads
  useEffect(() => {
    if (!email) {
      navigate("/login", { replace: true });
      return;
    }

    if (initialized.current) return;

    initialized.current = true;
    generateOTP();
  }, [email]);

  // OTP countdown
  useEffect(() => {
    if (!timerActive) return;

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime <= 1) {
          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive]);

  // Detect OTP expiry
  useEffect(() => {
    if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
      setError("OTP expired. Please request a new OTP.");
      setMessage("");
    }
  }, [timeLeft, timerActive]);

  // Handle OTP input
  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value) || isExpired || !otpSent) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value.slice(-1);

    setOtp(updatedOtp);
    setError("");
    setMessage("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle paste OTP
  const handlePaste = (e) => {
    e.preventDefault();

    if (isExpired || !otpSent) return;

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedValue) return;

    const updatedOtp = Array(6).fill("");

    pastedValue.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);
    setError("");
    setMessage("");

    inputRefs.current[Math.min(pastedValue.length, 5)]?.focus();
  };

  // Verify OTP and redirect to Dashboard
  const handleSubmit = async () => {
    const enteredOTP = otp.join("");

    if (!otpSent || isExpired) {
      setError("OTP has expired. Please request a new OTP.");
      return;
    }

    if (enteredOTP.length !== 6) {
      setError("Please enter all 6 digits.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const verifyResponse = await fetch(`${API}/OTP_Verification`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          otp: enteredOTP,
        }),
      });

      const verifyData = await verifyResponse.json();

      if (!verifyResponse.ok || verifyData.success === false) {
        throw new Error(verifyData.message || "Invalid OTP");
      }

      // OTP verified successfully
      setTimerActive(false);
      setOtpSent(false);

      // No email or userdata passed through navigation
      navigate("/Dashboard", {
        replace: true,
      });
    } catch (err) {
      setError(err.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (resending || !isExpired) return;

    setResending(true);

    try {
      await generateOTP();
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7ff] px-4 py-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">
          Mock<span className="text-blue-600">Interview</span>
        </h1>

        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 text-sm font-semibold text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Login
        </button>
      </nav>

      <div className="mx-auto mt-12 grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">
        {/* LEFT SECTION */}
        <div className="hidden min-h-[600px] items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-12 lg:flex">
          <div className="text-center">
            <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-full bg-blue-100">
              <div className="flex h-44 w-32 items-center justify-center rounded-[35px] border-[8px] border-blue-800 bg-white">
                <ShieldCheck size={65} className="text-blue-600" />
              </div>
            </div>

            <h2 className="mt-10 text-3xl font-bold text-slate-900">
              Secure Your Account
            </h2>

            <p className="mx-auto mt-4 max-w-sm leading-7 text-slate-600">
              Verify your email address to keep your MockInterview account safe
              and secure.
            </p>

            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-blue-700">
              <LockKeyhole size={17} />
              Secure email verification
            </div>

            <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-blue-200 bg-white/70 p-5">
              <div className="flex items-center justify-center gap-2 text-blue-700">
                <Clock size={20} />
                <span className="font-bold">5-Minute OTP Expiry</span>
              </div>

              <p className="mt-2 text-sm text-slate-600">
                Enter your verification code within 5 minutes.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-6 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50">
                <ShieldCheck size={48} className="text-blue-600" />
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                OTP Verification
              </h2>

              <p className="mt-4 text-slate-500">
                We've sent a 6-digit verification code to your email address.
              </p>

              <p className="mt-2 break-all text-lg font-semibold text-blue-600">
                {email}
              </p>
            </div>

            {/* TIMER */}
            <div
              className={`mt-8 flex items-center justify-between rounded-2xl border p-5 ${
                isExpired
                  ? "border-red-200 bg-red-50"
                  : "border-blue-100 bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-3">
                {isExpired ? (
                  <AlertCircle className="text-red-600" size={23} />
                ) : (
                  <Clock className="text-blue-600" size={23} />
                )}

                <div>
                  <p className="font-bold">
                    {!otpSent
                      ? "Sending OTP"
                      : isExpired
                        ? "OTP Expired"
                        : "Time Remaining"}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {!otpSent
                      ? "Please wait..."
                      : isExpired
                        ? "Request a new verification code"
                        : "Your OTP will expire soon"}
                  </p>
                </div>
              </div>

              <span className="text-xl font-bold text-blue-700">
                {otpSent ? formatTime(timeLeft) : "--:--"}
              </span>
            </div>

            {/* OTP INPUTS */}
            <div className="mt-10 flex justify-center gap-2 sm:gap-3">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  maxLength={1}
                  value={digit}
                  disabled={!otpSent || isExpired || loading}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onPaste={handlePaste}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !otp[index] && index > 0) {
                      inputRefs.current[index - 1]?.focus();
                    }

                    if (e.key === "ArrowLeft" && index > 0) {
                      inputRefs.current[index - 1]?.focus();
                    }

                    if (e.key === "ArrowRight" && index < 5) {
                      inputRefs.current[index + 1]?.focus();
                    }

                    if (e.key === "Enter") handleSubmit();
                  }}
                  className="h-12 w-11 rounded-xl border-2 border-slate-200 text-center text-xl font-bold text-blue-600 outline-none focus:border-blue-600 sm:h-16 sm:w-14"
                />
              ))}
            </div>

            {/* ERROR */}
            {error && (
              <p className="mt-4 text-center text-sm font-medium text-red-500">
                {error}
              </p>
            )}

            {/* SUCCESS */}
            {message && (
              <p className="mt-4 text-center text-sm font-medium text-green-600">
                {message}
              </p>
            )}

            {/* VERIFY BUTTON */}
            <button
              onClick={handleSubmit}
              disabled={
                otp.join("").length !== 6 || loading || !otpSent || isExpired
              }
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 py-4 font-semibold text-white shadow-lg hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify OTP"}

              {!loading && <ArrowRight size={20} />}
            </button>

            {/* OTP STATUS */}
            <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-500">
              <RefreshCw
                size={17}
                className={timerActive ? "text-blue-600" : "text-red-500"}
              />

              {!otpSent ? (
                <span>Sending verification code...</span>
              ) : timerActive ? (
                <span>
                  OTP expires in{" "}
                  <span className="font-semibold text-blue-600">
                    {formatTime(timeLeft)}
                  </span>
                </span>
              ) : (
                <span className="font-semibold text-red-500">OTP expired</span>
              )}
            </div>

            {/* RESEND */}
            {isExpired && (
              <div className="mt-5 flex justify-center gap-2 text-sm">
                <span>Didn't receive the code?</span>

                <button
                  onClick={handleResend}
                  disabled={resending}
                  className="font-semibold text-blue-600"
                >
                  {resending ? "Sending..." : "Resend OTP"}
                </button>
              </div>
            )}

            {/* SUPPORT */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                <HelpCircle size={17} />
                <span>Need help? Contact our support team.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
