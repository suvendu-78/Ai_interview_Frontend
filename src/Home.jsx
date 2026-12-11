// // import { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import Swal from "sweetalert2";

// // import {
// //   ArrowRight,
// //   FileText,
// //   Mic,
// //   BarChart3,
// //   Target,
// //   Upload,
// //   Play,
// //   CheckCircle2,
// //   LoaderCircle,
// // } from "lucide-react";

// // const features = [
// //   {
// //     icon: FileText,
// //     title: "Resume-Based Questions",
// //     description:
// //       "Use your resume as the starting point for a more relevant interview practice session.",
// //   },
// //   {
// //     icon: Mic,
// //     title: "Mock Interview Practice",
// //     description:
// //       "Practice answering interview questions and become more comfortable expressing your ideas.",
// //   },
// //   {
// //     icon: BarChart3,
// //     title: "Interview Feedback",
// //     description:
// //       "Review your interview performance and understand where your answers can improve.",
// //   },
// //   {
// //     icon: Target,
// //     title: "Skill Improvement",
// //     description:
// //       "Identify areas that need attention and focus your preparation more effectively.",
// //   },
// // ];

// // const steps = [
// //   {
// //     number: "01",
// //     title: "Upload Your Resume",
// //     description: "Upload your resume to begin your interview preparation.",
// //     icon: Upload,
// //   },
// //   {
// //     number: "02",
// //     title: "Start Practicing",
// //     description:
// //       "Take a mock interview and respond to the questions presented.",
// //     icon: Play,
// //   },
// //   {
// //     number: "03",
// //     title: "Review Your Feedback",
// //     description:
// //       "Go through your interview evaluation and understand your performance.",
// //     icon: BarChart3,
// //   },
// //   {
// //     number: "04",
// //     title: "Work on Improvements",
// //     description: "Use the feedback to prepare better for your next interview.",
// //     icon: Target,
// //   },
// // ];

// // const Home = () => {
// //   const navigate = useNavigate();

// //   const [resume, setResume] = useState({
// //     file: null,
// //     fileName: "",
// //     fileSize: 0,
// //   });

// //   const [loading, setLoading] = useState(false);

// //   // Handle PDF selection
// //   const handleResume = async (e) => {
// //     const file = e.target.files[0];

// //     if (!file) return;

// //     // Validate PDF
// //     if (
// //       file.type !== "application/pdf" &&
// //       !file.name.toLowerCase().endsWith(".pdf")
// //     ) {
// //       await Swal.fire({
// //         icon: "warning",
// //         title: "Invalid File",
// //         text: "Please upload a PDF file!",
// //         confirmButtonColor: "#2563eb",
// //       });

// //       e.target.value = "";
// //       return;
// //     }

// //     // Maximum 5 MB
// //     if (file.size > 5 * 1024 * 1024) {
// //       await Swal.fire({
// //         icon: "warning",
// //         title: "File Too Large",
// //         text: "PDF size should not exceed 5 MB!",
// //         confirmButtonColor: "#2563eb",
// //       });

// //       e.target.value = "";
// //       return;
// //     }

// //     setResume({
// //       file,
// //       fileName: file.name,
// //       fileSize: file.size,
// //     });

// //     // Clear old interview data when a new resume is selected
// //     sessionStorage.removeItem("interviewQuestions");
// //     sessionStorage.removeItem("resumeText");
// //   };

// //   // Upload PDF and generate AI interview questions
// //   const handleUpload = async () => {
// //     if (!resume.file) {
// //       await Swal.fire({
// //         icon: "warning",
// //         title: "Resume Required",
// //         text: "Please select your resume first!",
// //         confirmButtonColor: "#2563eb",
// //       });

// //       return;
// //     }

// //     try {
// //       setLoading(true);

// //       const formData = new FormData();
// //       formData.append("pdf", resume.file);

// //       // Send PDF to backend
// //       const response = await fetch(
// //         "http://localhost:8000/api/v1/mock_interview/extractPDFText",
// //         {
// //           method: "POST",
// //           credentials: "include",
// //           body: formData,
// //         },
// //       );

// //       const result = await response.json();

// //       console.log("Backend Response:", result);

// //       // Check backend response
// //       if (!response.ok || !result.success) {
// //         throw new Error(result.message || "Resume processing failed!");
// //       }

// //       // Check AI-generated questions
// //       const questions = result.questions;

// //       if (!Array.isArray(questions) || questions.length === 0) {
// //         throw new Error(
// //           "AI did not generate interview questions. Please try again.",
// //         );
// //       }

// //       // Save questions for Interview.jsx
// //       sessionStorage.setItem("interviewQuestions", JSON.stringify(questions));

// //       // Save extracted resume text
// //       if (result.text) {
// //         sessionStorage.setItem("resumeText", result.text);
// //       }

// //       console.log("Saved Interview Questions:", questions);

// //       // Show success popup
// //       await Swal.fire({
// //         icon: "success",
// //         title: "Resume Analyzed Successfully!",
// //         text: `${questions.length} personalized interview questions are ready.`,
// //         confirmButtonText: "Start Interview",
// //         confirmButtonColor: "#2563eb",
// //         allowOutsideClick: false,
// //       });

// //       // Navigate after questions are saved
// //       navigate("/interview");
// //     } catch (error) {
// //       console.error("PDF Upload Error:", error);

// //       await Swal.fire({
// //         icon: "error",
// //         title: "Resume Processing Failed!",
// //         text:
// //           error.message || "Unable to process your resume. Please try again.",
// //         confirmButtonText: "Try Again",
// //         confirmButtonColor: "#2563eb",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <main
// //       className="bg-white text-slate-800 overflow-hidden"
// //       style={{ fontFamily: "'DM Sans', sans-serif" }}
// //     >
// //       {/* Hero Section */}
// //       <section className="bg-[#f8faff]">
// //         <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
// //           <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
// //             <div>
// //               <div className="inline-flex items-center gap-2 text-blue-700 text-sm font-medium mb-7">
// //                 <span className="w-2 h-2 rounded-full bg-blue-600"></span>A
// //                 better way to prepare for interviews
// //               </div>

// //               <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.17] tracking-[-1.5px] text-[#172033] max-w-xl">
// //                 Prepare for your next interview,{" "}
// //                 <span className="text-blue-600">with confidence.</span>
// //               </h1>

// //               <p className="mt-6 text-[16px] sm:text-[17px] text-slate-600 leading-[1.8] max-w-xl">
// //                 Practice interviews using your resume, review your responses,
// //                 and understand where you can improve. Make your preparation more
// //                 focused before your next job interview.
// //               </p>

// //               <div className="flex flex-wrap items-center gap-3 mt-8">
// //                 <label
// //                   htmlFor="resume-upload"
// //                   className={`inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3.5 rounded-lg text-[15px] font-semibold transition ${
// //                     loading
// //                       ? "opacity-50 cursor-not-allowed"
// //                       : "cursor-pointer hover:bg-blue-700"
// //                   }`}
// //                 >
// //                   <Upload size={18} />
// //                   Upload Resume
// //                   <ArrowRight size={17} />
// //                 </label>

// //                 <input
// //                   id="resume-upload"
// //                   type="file"
// //                   accept=".pdf,application/pdf"
// //                   onChange={handleResume}
// //                   disabled={loading}
// //                   className="hidden"
// //                 />

// //                 <Link
// //                   to="/signup"
// //                   className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-800 px-6 py-3.5 rounded-lg text-[15px] font-medium hover:border-blue-500 hover:text-blue-600 transition"
// //                 >
// //                   Get Started
// //                   <ArrowRight size={17} />
// //                 </Link>
// //               </div>

// //               {/* Selected PDF Details */}
// //               {resume.file && (
// //                 <div className="mt-5 p-4 bg-white border border-blue-200 rounded-lg max-w-md">
// //                   <div className="flex items-center gap-3">
// //                     <FileText className="text-blue-600" size={25} />

// //                     <div className="flex-1 min-w-0">
// //                       <p className="text-sm font-semibold text-slate-800 truncate">
// //                         {resume.fileName}
// //                       </p>

// //                       <p className="text-xs text-slate-500">
// //                         {(resume.fileSize / 1024 / 1024).toFixed(2)} MB
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <button
// //                     onClick={handleUpload}
// //                     disabled={loading}
// //                     className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// //                   >
// //                     {loading ? (
// //                       <>
// //                         <LoaderCircle size={18} className="animate-spin" />
// //                         Analyzing Resume & Generating Questions...
// //                       </>
// //                     ) : (
// //                       <>
// //                         Upload and Generate Questions
// //                         <ArrowRight size={17} />
// //                       </>
// //                     )}
// //                   </button>

// //                   {loading && (
// //                     <p className="text-xs text-slate-500 text-center mt-3">
// //                       Please wait. AI is analyzing your resume.
// //                     </p>
// //                   )}
// //                 </div>
// //               )}

// //               <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7 text-[13px] text-slate-500">
// //                 <span className="flex items-center gap-2">
// //                   <CheckCircle2 size={16} className="text-emerald-600" />
// //                   Resume-based preparation
// //                 </span>

// //                 <span className="flex items-center gap-2">
// //                   <CheckCircle2 size={16} className="text-emerald-600" />
// //                   Interview feedback
// //                 </span>
// //               </div>
// //             </div>

// //             {/* Hero Image */}
// //             <div className="relative">
// //               <img
// //                 src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
// //                 alt="Professionals collaborating in a workspace"
// //                 className="w-full h-[330px] sm:h-[390px] lg:h-[440px] object-cover rounded-xl"
// //               />

// //               <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-md">
// //                 <p className="text-[15px] font-semibold text-slate-800">
// //                   Your preparation starts here
// //                 </p>

// //                 <p className="text-[13px] text-slate-500 mt-1">
// //                   Upload your resume and start working towards your next
// //                   interview.
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Features Section */}
// //       <section id="features" className="py-20 lg:py-24">
// //         <div className="max-w-7xl mx-auto px-6 lg:px-10">
// //           <div className="max-w-2xl mb-12">
// //             <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
// //               WHAT YOU CAN DO
// //             </p>

// //             <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.8px] text-[#172033]">
// //               Everything you need to prepare better
// //             </h2>

// //             <p className="text-[15px] text-slate-500 leading-7 mt-4">
// //               A straightforward approach to interview preparation, from
// //               understanding your resume to reviewing your performance.
// //             </p>
// //           </div>

// //           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
// //             {features.map((feature) => {
// //               const Icon = feature.icon;

// //               return (
// //                 <div
// //                   key={feature.title}
// //                   className="border-t border-slate-200 pt-6 hover:border-blue-500 transition-colors duration-300"
// //                 >
// //                   <div className="w-11 h-11 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg mb-5">
// //                     <Icon size={22} strokeWidth={1.8} />
// //                   </div>

// //                   <h3 className="text-[17px] font-semibold text-[#172033]">
// //                     {feature.title}
// //                   </h3>

// //                   <p className="text-[14px] text-slate-500 leading-[1.8] mt-3">
// //                     {feature.description}
// //                   </p>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </section>

// //       {/* How It Works */}
// //       <section id="how-it-works" className="bg-[#f8faff] py-20 lg:py-24">
// //         <div className="max-w-7xl mx-auto px-6 lg:px-10">
// //           <div className="max-w-2xl mb-12">
// //             <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
// //               HOW IT WORKS
// //             </p>

// //             <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.8px] text-[#172033]">
// //               Four steps to better preparation
// //             </h2>

// //             <p className="text-[15px] text-slate-500 mt-4 leading-7">
// //               Follow a simple process to practice, review your performance and
// //               improve your interview skills.
// //             </p>
// //           </div>

// //           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
// //             {steps.map((step) => {
// //               const Icon = step.icon;

// //               return (
// //                 <div
// //                   key={step.number}
// //                   className="bg-white border border-slate-200 rounded-lg p-6 hover:border-blue-300 transition-colors duration-300"
// //                 >
// //                   <div className="flex items-center justify-between mb-7">
// //                     <span className="text-[25px] font-medium text-blue-600">
// //                       {step.number}
// //                     </span>

// //                     <div className="w-10 h-10 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg">
// //                       <Icon size={21} strokeWidth={1.8} />
// //                     </div>
// //                   </div>

// //                   <h3 className="text-[16px] font-semibold text-[#172033]">
// //                     {step.title}
// //                   </h3>

// //                   <p className="text-[14px] text-slate-500 leading-[1.8] mt-3">
// //                     {step.description}
// //                   </p>
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           <div className="mt-10">
// //             <Link
// //               to="/signup"
// //               className="inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3.5 rounded-lg text-[14px] font-semibold hover:bg-blue-700 transition"
// //             >
// //               Start Your Preparation
// //               <ArrowRight size={18} />
// //             </Link>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Preparation Section */}
// //       <section className="py-20 lg:py-24">
// //         <div className="max-w-7xl mx-auto px-6 lg:px-10">
// //           <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
// //             <div>
// //               <img
// //                 src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85"
// //                 alt="Students preparing and studying together"
// //                 className="w-full h-[320px] sm:h-[400px] object-cover rounded-xl"
// //               />
// //             </div>

// //             <div>
// //               <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
// //                 PREPARE AT YOUR PACE
// //               </p>

// //               <h2 className="text-[29px] sm:text-[36px] font-semibold leading-[1.25] tracking-[-0.8px] text-[#172033]">
// //                 Good interviews start with good preparation.
// //               </h2>

// //               <p className="text-[15px] text-slate-600 leading-[1.9] mt-5">
// //                 Knowing your skills is important, but explaining them clearly
// //                 matters too. MockInterview gives you an opportunity to practice
// //                 your responses and review your preparation before facing an
// //                 actual interview.
// //               </p>

// //               <div className="mt-7 space-y-5">
// //                 {[
// //                   {
// //                     title: "Understand your preparation",
// //                     description:
// //                       "Review your answers and identify what needs improvement.",
// //                   },
// //                   {
// //                     title: "Practice with purpose",
// //                     description:
// //                       "Spend more time improving the areas that need attention.",
// //                   },
// //                   {
// //                     title: "Build interview confidence",
// //                     description:
// //                       "Get comfortable presenting your knowledge and experience.",
// //                   },
// //                 ].map((item) => (
// //                   <div key={item.title} className="flex gap-3 items-start">
// //                     <CheckCircle2
// //                       className="text-blue-600 shrink-0 mt-1"
// //                       size={19}
// //                     />

// //                     <div>
// //                       <h3 className="text-[15px] font-semibold text-slate-800">
// //                         {item.title}
// //                       </h3>

// //                       <p className="text-[14px] text-slate-500 mt-1 leading-6">
// //                         {item.description}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>

// //               <Link
// //                 to="/signup"
// //                 className="inline-flex items-center gap-2 mt-8 text-blue-600 text-[15px] font-semibold hover:gap-4 transition-all"
// //               >
// //                 Get Started
// //                 <ArrowRight size={18} />
// //               </Link>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* FAQ */}
// //       <section id="faq" className="bg-[#f8faff] py-20 lg:py-24">
// //         <div className="max-w-3xl mx-auto px-6">
// //           <div className="text-center mb-10">
// //             <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
// //               FAQ
// //             </p>

// //             <h2 className="text-[29px] sm:text-[34px] font-semibold tracking-[-0.8px] text-[#172033]">
// //               Frequently Asked Questions
// //             </h2>
// //           </div>

// //           <div className="divide-y divide-slate-200 border-y border-slate-200">
// //             <details className="group py-5" open>
// //               <summary className="flex justify-between items-center gap-4 cursor-pointer list-none text-[15px] font-semibold text-slate-800">
// //                 How does MockInterview work?
// //                 <span className="text-blue-600 text-xl font-normal group-open:rotate-45 transition-transform">
// //                   +
// //                 </span>
// //               </summary>

// //               <p className="text-slate-500 text-[14px] leading-7 mt-4">
// //                 Upload your resume, take a mock interview and review the
// //                 feedback provided after your session.
// //               </p>
// //             </details>

// //             <details className="group py-5">
// //               <summary className="flex justify-between items-center gap-4 cursor-pointer list-none text-[15px] font-semibold text-slate-800">
// //                 Can I upload my existing resume?
// //                 <span className="text-blue-600 text-xl font-normal group-open:rotate-45 transition-transform">
// //                   +
// //                 </span>
// //               </summary>

// //               <p className="text-slate-500 text-[14px] leading-7 mt-4">
// //                 Yes. You can upload your resume in PDF format to begin your
// //                 preparation.
// //               </p>
// //             </details>

// //             <details className="group py-5">
// //               <summary className="flex justify-between items-center gap-4 cursor-pointer list-none text-[15px] font-semibold text-slate-800">
// //                 Will I receive feedback after the interview?
// //                 <span className="text-blue-600 text-xl font-normal group-open:rotate-45 transition-transform">
// //                   +
// //                 </span>
// //               </summary>

// //               <p className="text-slate-500 text-[14px] leading-7 mt-4">
// //                 MockInterview is designed to provide interview feedback so you
// //                 can review your responses and identify areas for improvement.
// //               </p>
// //             </details>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Final CTA */}
// //       <section className="py-20">
// //         <div className="max-w-7xl mx-auto px-6 lg:px-10">
// //           <div className="bg-[#245fe5] rounded-xl px-7 py-12 sm:px-14 sm:py-14 text-center">
// //             <h2 className="text-[27px] sm:text-[34px] font-semibold text-white tracking-[-0.5px]">
// //               Take the next step in your interview preparation.
// //             </h2>

// //             <p className="text-blue-100 text-[15px] mt-4 max-w-2xl mx-auto leading-7">
// //               Start practicing with MockInterview and prepare yourself for the
// //               opportunities ahead.
// //             </p>

// //             <Link
// //               to="/signup"
// //               className="inline-flex items-center gap-3 bg-white text-blue-700 px-6 py-3.5 rounded-lg text-[14px] font-semibold mt-7 hover:bg-blue-50 transition"
// //             >
// //               Get Started
// //               <ArrowRight size={18} />
// //             </Link>
// //           </div>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // };

// // export default Home;

// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";

// import {
//   ArrowRight,
//   FileText,
//   Mic,
//   BarChart3,
//   Target,
//   Upload,
//   Play,
//   CheckCircle2,
//   LoaderCircle,
// } from "lucide-react";

// const features = [
//   {
//     icon: FileText,
//     title: "Resume-Based Questions",
//     description:
//       "Use your resume as the starting point for a more relevant interview practice session.",
//   },
//   {
//     icon: Mic,
//     title: "Mock Interview Practice",
//     description:
//       "Practice answering interview questions and become more comfortable expressing your ideas.",
//   },
//   {
//     icon: BarChart3,
//     title: "Interview Feedback",
//     description:
//       "Review your interview performance and understand where your answers can improve.",
//   },
//   {
//     icon: Target,
//     title: "Skill Improvement",
//     description:
//       "Identify areas that need attention and focus your preparation more effectively.",
//   },
// ];

// const steps = [
//   {
//     number: "01",
//     title: "Upload Your Resume",
//     description: "Upload your resume to begin your interview preparation.",
//     icon: Upload,
//   },
//   {
//     number: "02",
//     title: "Start Practicing",
//     description:
//       "Take a mock interview and respond to the questions presented.",
//     icon: Play,
//   },
//   {
//     number: "03",
//     title: "Review Your Feedback",
//     description:
//       "Go through your interview evaluation and understand your performance.",
//     icon: BarChart3,
//   },
//   {
//     number: "04",
//     title: "Work on Improvements",
//     description: "Use the feedback to prepare better for your next interview.",
//     icon: Target,
//   },
// ];

// const Home = () => {
//   const navigate = useNavigate();

//   const [resume, setResume] = useState({
//     file: null,
//     fileName: "",
//     fileSize: 0,
//   });

//   const [loading, setLoading] = useState(false);
//   const [checkingAuth, setCheckingAuth] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [authChecked, setAuthChecked] = useState(false);

//   // Check whether user is logged in
//   const checkLogin = async () => {
//     try {
//       setCheckingAuth(true);

//       const response = await fetch(
//         "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview/checkAuth",
//         {
//           method: "GET",
//           credentials: "include",
//         },
//       );

//       const result = await response.json();

//       const loggedIn = response.ok && result.success;

//       setIsLoggedIn(loggedIn);
//       setAuthChecked(true);

//       return loggedIn;
//     } catch (error) {
//       console.error("Authentication Check Error:", error);
//       setIsLoggedIn(false);
//       setAuthChecked(true);
//       return false;
//     } finally {
//       setCheckingAuth(false);
//     }
//   };

//   // Show login popup
//   const showLoginPopup = async () => {
//     const result = await Swal.fire({
//       icon: "info",
//       title: "Login Required!",
//       text: "Please login to your account before uploading your resume and starting an AI mock interview.",
//       showCancelButton: true,
//       confirmButtonText: "Login Now",
//       cancelButtonText: "Cancel",
//       confirmButtonColor: "#2563eb",
//       cancelButtonColor: "#64748b",
//       reverseButtons: true,
//       allowOutsideClick: false,
//     });

//     if (result.isConfirmed) {
//       navigate("/login");
//     }
//   };

//   // Handle resume upload button click
//   const handleUploadClick = async () => {
//     if (loading || checkingAuth) return;

//     const loggedIn = await checkLogin();

//     if (!loggedIn) {
//       await showLoginPopup();
//       return;
//     }

//     document.getElementById("resume-upload")?.click();
//   };

//   // Handle PDF selection
//   const handleResume = async (e) => {
//     const file = e.target.files[0];

//     if (!file) return;

//     if (
//       file.type !== "application/pdf" &&
//       !file.name.toLowerCase().endsWith(".pdf")
//     ) {
//       await Swal.fire({
//         icon: "warning",
//         title: "Invalid File",
//         text: "Please upload a PDF file!",
//         confirmButtonColor: "#2563eb",
//       });

//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       await Swal.fire({
//         icon: "warning",
//         title: "File Too Large",
//         text: "PDF size should not exceed 5 MB!",
//         confirmButtonColor: "#2563eb",
//       });

//       e.target.value = "";
//       return;
//     }

//     setResume({
//       file,
//       fileName: file.name,
//       fileSize: file.size,
//     });

//     sessionStorage.removeItem("interviewQuestions");
//     sessionStorage.removeItem("resumeText");
//   };

//   // Upload PDF and generate AI interview questions
//   const handleUpload = async () => {
//     if (!resume.file) {
//       await Swal.fire({
//         icon: "warning",
//         title: "Resume Required",
//         text: "Please select your resume first!",
//         confirmButtonColor: "#2563eb",
//       });

//       return;
//     }

//     try {
//       setLoading(true);

//       // Verify authentication again before upload
//       const loggedIn = await checkLogin();

//       if (!loggedIn) {
//         setLoading(false);
//         await showLoginPopup();
//         return;
//       }

//       const formData = new FormData();
//       formData.append("pdf", resume.file);

//       const response = await fetch(
//         "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview/extractPDFText",
//         {
//           method: "POST",
//           credentials: "include",
//           body: formData,
//         },
//       );

//       const result = await response.json();

//       console.log("Backend Response:", result);

//       if (response.status === 401 || response.status === 403) {
//         setIsLoggedIn(false);
//         setLoading(false);
//         await showLoginPopup();
//         return;
//       }

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Resume processing failed!");
//       }

//       const questions = result.questions;

//       if (!Array.isArray(questions) || questions.length === 0) {
//         throw new Error(
//           "AI did not generate interview questions. Please try again.",
//         );
//       }

//       sessionStorage.setItem("interviewQuestions", JSON.stringify(questions));

//       if (result.text) {
//         sessionStorage.setItem("resumeText", result.text);
//       }

//       console.log("Saved Interview Questions:", questions);

//       await Swal.fire({
//         icon: "success",
//         title: "Resume Analyzed Successfully!",
//         text: `${questions.length} personalized interview questions are ready.`,
//         confirmButtonText: "Start Interview",
//         confirmButtonColor: "#2563eb",
//         allowOutsideClick: false,
//       });

//       navigate("/interview");
//     } catch (error) {
//       console.error("PDF Upload Error:", error);

//       await Swal.fire({
//         icon: "error",
//         title: "Resume Processing Failed!",
//         text:
//           error.message || "Unable to process your resume. Please try again.",
//         confirmButtonText: "Try Again",
//         confirmButtonColor: "#2563eb",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main
//       className="bg-white text-slate-800 overflow-hidden"
//       style={{ fontFamily: "'DM Sans', sans-serif" }}
//     >
//       <section className="bg-[#f8faff]">
//         <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
//           <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//             <div>
//               <div className="inline-flex items-center gap-2 text-blue-700 text-sm font-medium mb-7">
//                 <span className="w-2 h-2 rounded-full bg-blue-600"></span>A
//                 better way to prepare for interviews
//               </div>

//               <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.17] tracking-[-1.5px] text-[#172033] max-w-xl">
//                 Prepare for your next interview,{" "}
//                 <span className="text-blue-600">with confidence.</span>
//               </h1>

//               <p className="mt-6 text-[16px] sm:text-[17px] text-slate-600 leading-[1.8] max-w-xl">
//                 Practice interviews using your resume, review your responses,
//                 and understand where you can improve. Make your preparation more
//                 focused before your next job interview.
//               </p>

//               <div className="flex flex-wrap items-center gap-3 mt-8">
//                 <button
//                   type="button"
//                   onClick={handleUploadClick}
//                   disabled={loading || checkingAuth}
//                   className={`inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3.5 rounded-lg text-[15px] font-semibold transition ${
//                     loading || checkingAuth
//                       ? "opacity-60 cursor-not-allowed"
//                       : "cursor-pointer hover:bg-blue-700"
//                   }`}
//                 >
//                   {checkingAuth ? (
//                     <LoaderCircle size={18} className="animate-spin" />
//                   ) : (
//                     <Upload size={18} />
//                   )}

//                   {checkingAuth ? "Checking Login..." : "Upload Resume"}

//                   <ArrowRight size={17} />
//                 </button>

//                 <input
//                   id="resume-upload"
//                   type="file"
//                   accept=".pdf,application/pdf"
//                   onChange={handleResume}
//                   disabled={loading}
//                   className="hidden"
//                 />

//                 <Link
//                   to="/signup"
//                   className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-800 px-6 py-3.5 rounded-lg text-[15px] font-medium hover:border-blue-500 hover:text-blue-600 transition"
//                 >
//                   Get Started
//                   <ArrowRight size={17} />
//                 </Link>
//               </div>

//               {resume.file && (
//                 <div className="mt-5 p-4 bg-white border border-blue-200 rounded-lg max-w-md">
//                   <div className="flex items-center gap-3">
//                     <FileText className="text-blue-600" size={25} />

//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm font-semibold text-slate-800 truncate">
//                         {resume.fileName}
//                       </p>

//                       <p className="text-xs text-slate-500">
//                         {(resume.fileSize / 1024 / 1024).toFixed(2)} MB
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     onClick={handleUpload}
//                     disabled={loading}
//                     className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                   >
//                     {loading ? (
//                       <>
//                         <LoaderCircle size={18} className="animate-spin" />
//                         Analyzing Resume & Generating Questions...
//                       </>
//                     ) : (
//                       <>
//                         Upload and Generate Questions
//                         <ArrowRight size={17} />
//                       </>
//                     )}
//                   </button>

//                   {loading && (
//                     <p className="text-xs text-slate-500 text-center mt-3">
//                       Please wait. AI is analyzing your resume.
//                     </p>
//                   )}
//                 </div>
//               )}

//               <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7 text-[13px] text-slate-500">
//                 <span className="flex items-center gap-2">
//                   <CheckCircle2 size={16} className="text-emerald-600" />
//                   Resume-based preparation
//                 </span>

//                 <span className="flex items-center gap-2">
//                   <CheckCircle2 size={16} className="text-emerald-600" />
//                   Interview feedback
//                 </span>
//               </div>
//             </div>

//             <div className="relative">
//               <img
//                 src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
//                 alt="Professionals collaborating in a workspace"
//                 className="w-full h-[330px] sm:h-[390px] lg:h-[440px] object-cover rounded-xl"
//               />

//               <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-md">
//                 <p className="text-[15px] font-semibold text-slate-800">
//                   Your preparation starts here
//                 </p>

//                 <p className="text-[13px] text-slate-500 mt-1">
//                   Upload your resume and start working towards your next
//                   interview.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section id="features" className="py-20 lg:py-24">
//         <div className="max-w-7xl mx-auto px-6 lg:px-10">
//           <div className="max-w-2xl mb-12">
//             <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
//               WHAT YOU CAN DO
//             </p>

//             <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.8px] text-[#172033]">
//               Everything you need to prepare better
//             </h2>

//             <p className="text-[15px] text-slate-500 leading-7 mt-4">
//               A straightforward approach to interview preparation, from
//               understanding your resume to reviewing your performance.
//             </p>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
//             {features.map((feature) => {
//               const Icon = feature.icon;

//               return (
//                 <div
//                   key={feature.title}
//                   className="border-t border-slate-200 pt-6 hover:border-blue-500 transition-colors duration-300"
//                 >
//                   <div className="w-11 h-11 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg mb-5">
//                     <Icon size={22} strokeWidth={1.8} />
//                   </div>

//                   <h3 className="text-[17px] font-semibold text-[#172033]">
//                     {feature.title}
//                   </h3>

//                   <p className="text-[14px] text-slate-500 leading-[1.8] mt-3">
//                     {feature.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       <section id="how-it-works" className="bg-[#f8faff] py-20 lg:py-24">
//         <div className="max-w-7xl mx-auto px-6 lg:px-10">
//           <div className="max-w-2xl mb-12">
//             <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
//               HOW IT WORKS
//             </p>

//             <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.8px] text-[#172033]">
//               Four steps to better preparation
//             </h2>

//             <p className="text-[15px] text-slate-500 mt-4 leading-7">
//               Follow a simple process to practice, review your performance and
//               improve your interview skills.
//             </p>
//           </div>

//           <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
//             {steps.map((step) => {
//               const Icon = step.icon;

//               return (
//                 <div
//                   key={step.number}
//                   className="bg-white border border-slate-200 rounded-lg p-6 hover:border-blue-300 transition-colors duration-300"
//                 >
//                   <div className="flex items-center justify-between mb-7">
//                     <span className="text-[25px] font-medium text-blue-600">
//                       {step.number}
//                     </span>

//                     <div className="w-10 h-10 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg">
//                       <Icon size={21} strokeWidth={1.8} />
//                     </div>
//                   </div>

//                   <h3 className="text-[16px] font-semibold text-[#172033]">
//                     {step.title}
//                   </h3>

//                   <p className="text-[14px] text-slate-500 leading-[1.8] mt-3">
//                     {step.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="mt-10">
//             <Link
//               to="/signup"
//               className="inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3.5 rounded-lg text-[14px] font-semibold hover:bg-blue-700 transition"
//             >
//               Start Your Preparation
//               <ArrowRight size={18} />
//             </Link>
//           </div>
//         </div>
//       </section>

//       <section className="py-20 lg:py-24">
//         <div className="max-w-7xl mx-auto px-6 lg:px-10">
//           <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//             <div>
//               <img
//                 src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85"
//                 alt="Students preparing and studying together"
//                 className="w-full h-[320px] sm:h-[400px] object-cover rounded-xl"
//               />
//             </div>

//             <div>
//               <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
//                 PREPARE AT YOUR PACE
//               </p>

//               <h2 className="text-[29px] sm:text-[36px] font-semibold leading-[1.25] tracking-[-0.8px] text-[#172033]">
//                 Good interviews start with good preparation.
//               </h2>

//               <p className="text-[15px] text-slate-600 leading-[1.9] mt-5">
//                 Knowing your skills is important, but explaining them clearly
//                 matters too. MockInterview gives you an opportunity to practice
//                 your responses and review your preparation before facing an
//                 actual interview.
//               </p>

//               <div className="mt-7 space-y-5">
//                 {[
//                   {
//                     title: "Understand your preparation",
//                     description:
//                       "Review your answers and identify what needs improvement.",
//                   },
//                   {
//                     title: "Practice with purpose",
//                     description:
//                       "Spend more time improving the areas that need attention.",
//                   },
//                   {
//                     title: "Build interview confidence",
//                     description:
//                       "Get comfortable presenting your knowledge and experience.",
//                   },
//                 ].map((item) => (
//                   <div key={item.title} className="flex gap-3 items-start">
//                     <CheckCircle2
//                       className="text-blue-600 shrink-0 mt-1"
//                       size={19}
//                     />

//                     <div>
//                       <h3 className="text-[15px] font-semibold text-slate-800">
//                         {item.title}
//                       </h3>

//                       <p className="text-[14px] text-slate-500 mt-1 leading-6">
//                         {item.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <Link
//                 to="/signup"
//                 className="inline-flex items-center gap-2 mt-8 text-blue-600 text-[15px] font-semibold hover:gap-4 transition-all"
//               >
//                 Get Started
//                 <ArrowRight size={18} />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section id="faq" className="bg-[#f8faff] py-20 lg:py-24">
//         <div className="max-w-3xl mx-auto px-6">
//           <div className="text-center mb-10">
//             <p className="text-[13px] font-semibold text-blue-600 mb-3 tracking-wide">
//               FAQ
//             </p>

//             <h2 className="text-[29px] sm:text-[34px] font-semibold tracking-[-0.8px] text-[#172033]">
//               Frequently Asked Questions
//             </h2>
//           </div>

//           <div className="divide-y divide-slate-200 border-y border-slate-200">
//             <details className="group py-5" open>
//               <summary className="flex justify-between items-center gap-4 cursor-pointer list-none text-[15px] font-semibold text-slate-800">
//                 How does MockInterview work?
//                 <span className="text-blue-600 text-xl font-normal group-open:rotate-45 transition-transform">
//                   +
//                 </span>
//               </summary>

//               <p className="text-slate-500 text-[14px] leading-7 mt-4">
//                 Upload your resume, take a mock interview and review the
//                 feedback provided after your session.
//               </p>
//             </details>

//             <details className="group py-5">
//               <summary className="flex justify-between items-center gap-4 cursor-pointer list-none text-[15px] font-semibold text-slate-800">
//                 Can I upload my existing resume?
//                 <span className="text-blue-600 text-xl font-normal group-open:rotate-45 transition-transform">
//                   +
//                 </span>
//               </summary>

//               <p className="text-slate-500 text-[14px] leading-7 mt-4">
//                 Yes. You can upload your resume in PDF format to begin your
//                 preparation.
//               </p>
//             </details>

//             <details className="group py-5">
//               <summary className="flex justify-between items-center gap-4 cursor-pointer list-none text-[15px] font-semibold text-slate-800">
//                 Will I receive feedback after the interview?
//                 <span className="text-blue-600 text-xl font-normal group-open:rotate-45 transition-transform">
//                   +
//                 </span>
//               </summary>

//               <p className="text-slate-500 text-[14px] leading-7 mt-4">
//                 MockInterview is designed to provide interview feedback so you
//                 can review your responses and identify areas for improvement.
//               </p>
//             </details>
//           </div>
//         </div>
//       </section>

//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-6 lg:px-10">
//           <div className="bg-[#245fe5] rounded-xl px-7 py-12 sm:px-14 sm:py-14 text-center">
//             <h2 className="text-[27px] sm:text-[34px] font-semibold text-white tracking-[-0.5px]">
//               Take the next step in your interview preparation.
//             </h2>

//             <p className="text-blue-100 text-[15px] mt-4 max-w-2xl mx-auto leading-7">
//               Start practicing with MockInterview and prepare yourself for the
//               opportunities ahead.
//             </p>

//             <Link
//               to="/signup"
//               className="inline-flex items-center gap-3 bg-white text-blue-700 px-6 py-3.5 rounded-lg text-[14px] font-semibold mt-7 hover:bg-blue-50 transition"
//             >
//               Get Started
//               <ArrowRight size={18} />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Home;
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  ArrowRight,
  FileText,
  Mic,
  BarChart3,
  Target,
  Upload,
  Play,
  CheckCircle2,
  LoaderCircle,
  Sparkles,
  ShieldCheck,
  Clock3,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Resume-Based Questions",
    description:
      "Use your resume as the starting point for a more relevant interview practice session.",
  },
  {
    icon: Mic,
    title: "Mock Interview Practice",
    description:
      "Practice answering interview questions and become more comfortable expressing your ideas.",
  },
  {
    icon: BarChart3,
    title: "Interview Feedback",
    description:
      "Review your interview performance and understand where your answers can improve.",
  },
  {
    icon: Target,
    title: "Skill Improvement",
    description:
      "Identify areas that need attention and focus your preparation more effectively.",
  },
];

const steps = [
  {
    number: "01",
    title: "Upload Your Resume",
    description: "Upload your resume to begin your interview preparation.",
    icon: Upload,
  },
  {
    number: "02",
    title: "Start Practicing",
    description:
      "Take a mock interview and respond to the questions presented.",
    icon: Play,
  },
  {
    number: "03",
    title: "Review Your Feedback",
    description:
      "Go through your interview evaluation and understand your performance.",
    icon: BarChart3,
  },
  {
    number: "04",
    title: "Work on Improvements",
    description: "Use the feedback to prepare better for your next interview.",
    icon: Target,
  },
];

const Home = () => {
  const navigate = useNavigate();

  const [resume, setResume] = useState({
    file: null,
    fileName: "",
    fileSize: 0,
  });

  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  // Check whether user is logged in
  const checkLogin = async () => {
    try {
      setCheckingAuth(true);

      const response = await fetch(
        "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview/checkAuth",
        {
          method: "GET",
          credentials: "include",
        },
      );

      const result = await response.json();

      const loggedIn = response.ok && result.success;

      setIsLoggedIn(loggedIn);
      setAuthChecked(true);

      return loggedIn;
    } catch (error) {
      console.error("Authentication Check Error:", error);
      setIsLoggedIn(false);
      setAuthChecked(true);
      return false;
    } finally {
      setCheckingAuth(false);
    }
  };

  // Show login popup
  const showLoginPopup = async () => {
    const result = await Swal.fire({
      icon: "info",
      title: "Login Required!",
      text: "Please login to your account before uploading your resume and starting an AI mock interview.",
      showCancelButton: true,
      confirmButtonText: "Login Now",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#64748b",
      reverseButtons: true,
      allowOutsideClick: false,
    });

    if (result.isConfirmed) {
      navigate("/login");
    }
  };

  // Handle resume upload button click
  const handleUploadClick = async () => {
    if (loading || checkingAuth) return;

    const loggedIn = await checkLogin();

    if (!loggedIn) {
      await showLoginPopup();
      return;
    }

    document.getElementById("resume-upload")?.click();
  };

  // Handle PDF selection
  const handleResume = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      await Swal.fire({
        icon: "warning",
        title: "Invalid File",
        text: "Please upload a PDF file!",
        confirmButtonColor: "#2563eb",
      });

      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      await Swal.fire({
        icon: "warning",
        title: "File Too Large",
        text: "PDF size should not exceed 5 MB!",
        confirmButtonColor: "#2563eb",
      });

      e.target.value = "";
      return;
    }

    setResume({
      file,
      fileName: file.name,
      fileSize: file.size,
    });

    sessionStorage.removeItem("interviewQuestions");
    sessionStorage.removeItem("resumeText");
  };

  // Upload PDF and generate AI interview questions
  const handleUpload = async () => {
    if (!resume.file) {
      await Swal.fire({
        icon: "warning",
        title: "Resume Required",
        text: "Please select your resume first!",
        confirmButtonColor: "#2563eb",
      });

      return;
    }

    try {
      setLoading(true);

      // Verify authentication again before upload
      const loggedIn = await checkLogin();

      if (!loggedIn) {
        setLoading(false);
        await showLoginPopup();
        return;
      }

      const formData = new FormData();
      formData.append("pdf", resume.file);

      const response = await fetch(
        "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview/extractPDFText",
        {
          method: "POST",
          credentials: "include",
          body: formData,
        },
      );

      const result = await response.json();

      console.log("Backend Response:", result);

      if (response.status === 401 || response.status === 403) {
        setIsLoggedIn(false);
        setLoading(false);
        await showLoginPopup();
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Resume processing failed!");
      }

      const questions = result.questions;

      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error(
          "AI did not generate interview questions. Please try again.",
        );
      }

      sessionStorage.setItem("interviewQuestions", JSON.stringify(questions));

      if (result.text) {
        sessionStorage.setItem("resumeText", result.text);
      }

      console.log("Saved Interview Questions:", questions);

      await Swal.fire({
        icon: "success",
        title: "Resume Analyzed Successfully!",
        text: `${questions.length} personalized interview questions are ready.`,
        confirmButtonText: "Start Interview",
        confirmButtonColor: "#2563eb",
        allowOutsideClick: false,
      });

      navigate("/interview");
    } catch (error) {
      console.error("PDF Upload Error:", error);

      await Swal.fire({
        icon: "error",
        title: "Resume Processing Failed!",
        text:
          error.message || "Unable to process your resume. Please try again.",
        confirmButtonText: "Try Again",
        confirmButtonColor: "#2563eb",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="min-h-screen overflow-hidden bg-white text-slate-900"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <div className="relative overflow-hidden bg-[#f7f9ff]">
        <div className="pointer-events-none absolute -right-40 -top-44 h-[560px] w-[560px] rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-indigo-100/70 blur-3xl" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <Mic size={21} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#172554]">
              Mock<span className="text-blue-600">Interview</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              FAQ
            </a>
          </nav>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-600"
          >
            Log in <ArrowUpRight size={16} />
          </Link>
        </header>

        <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-10 lg:pb-28 lg:pt-16">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em] text-blue-700 shadow-sm">
              <Sparkles size={15} />
              Your next opportunity starts here
            </div>

            <h1 className="max-w-2xl text-[42px] font-bold leading-[1.12] tracking-[-2px] text-[#14213d] sm:text-[54px] lg:text-[64px]">
              Walk into your next interview
              <span className="mt-1 block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                with confidence.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Turn your resume into a focused interview practice session.
              Prepare with relevant questions, practice your answers, and
              improve your interview skills.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleUploadClick}
                disabled={loading || checkingAuth}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {checkingAuth ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Checking login...
                  </>
                ) : (
                  <>
                    Upload Your Resume
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
              >
                Create an account
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <input
              id="resume-upload"
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleResume}
              className="hidden"
            />

            {resume.file && (
              <div className="mt-6 max-w-xl rounded-2xl border border-blue-100 bg-white p-4 shadow-lg shadow-blue-900/5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <FileText size={23} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-slate-800">
                        {resume.fileName}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {(resume.fileSize / (1024 * 1024)).toFixed(2)} MB · PDF
                        document
                      </span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleUpload}
                    disabled={loading}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <LoaderCircle size={17} className="animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Start Interview
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-600" />
                Secure resume upload
              </span>
              <span className="inline-flex items-center gap-2">
                <FileText size={15} className="text-blue-600" />
                PDF up to 5 MB
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={15} className="text-blue-600" />
                Practice at your pace
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-blue-200/60 to-indigo-100/40 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-3 shadow-2xl shadow-blue-900/10">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Professionals collaborating and preparing for an interview"
                className="h-[300px] w-full rounded-[25px] object-cover sm:h-[410px]"
              />

              <div className="absolute left-7 top-7 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Mic size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-800">
                      Interview practice
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      Prepare with confidence
                    </span>
                  </span>
                </div>
              </div>

              <div className="absolute bottom-7 right-7 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-800">
                      Keep improving
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      Learn from every attempt
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-5 -z-10 h-32 w-32 rounded-full bg-indigo-200/60 blur-2xl" />
          </div>
        </section>
      </div>

      <section className="border-y border-slate-100 bg-white px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileText size={21} />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-800">
                Resume-focused
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                Practice based on your profile
              </span>
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Mic size={21} />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-800">
                Interview practice
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                Improve how you communicate
              </span>
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BarChart3 size={21} />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-800">
                Useful feedback
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                Understand where to improve
              </span>
            </span>
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              What you get
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#17213b] sm:text-4xl">
              Everything you need to prepare better.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
              Make your preparation more structured with tools that help you
              practice, understand your performance, and keep improving.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={25} />
                  </span>

                  <h3 className="mt-7 text-lg font-bold text-[#17213b]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-blue-600">
                    Learn and improve
                    <ArrowRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="bg-[#f7f9ff] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_0.7fr]">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                Simple process
              </span>
              <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-tight text-[#17213b] sm:text-4xl">
                Four steps to feel interview-ready.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500 md:justify-self-end">
              Start with your resume, practice your responses, and use your
              feedback to make your next attempt stronger.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-3xl border border-slate-100 bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-bold tracking-tight text-blue-100">
                      {step.number}
                    </span>

                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={22} />
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg font-bold text-[#17213b]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Start your preparation
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-3xl bg-blue-100" />

            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85"
              alt="Students preparing and studying together"
              className="relative h-[330px] w-full rounded-[28px] object-cover shadow-xl sm:h-[440px]"
            />

            <div className="absolute -bottom-6 right-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:right-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Target size={22} />
                </span>

                <span>
                  <span className="block text-sm font-bold text-slate-800">
                    Practice with purpose
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    One step at a time
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 lg:pt-0">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Prepare at your pace
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#17213b] sm:text-4xl">
              Good interviews start with thoughtful preparation.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500">
              Knowing your skills is important, but explaining them clearly
              matters too. MockInterview gives you an opportunity to practice
              your responses and review your preparation before facing an actual
              interview.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  title: "Understand your preparation",
                  description:
                    "Review your answers and identify what needs improvement.",
                },
                {
                  title: "Practice with purpose",
                  description:
                    "Spend more time improving the areas that need attention.",
                },
                {
                  title: "Build interview confidence",
                  description:
                    "Get comfortable presenting your knowledge and experience.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <CheckCircle2 size={18} />
                  </span>

                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/signup"
              className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:gap-4"
            >
              Get started
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="bg-[#f7f9ff] px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Need to know
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#17213b] sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            <details
              className="group rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-sm"
              open
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-800">
                How does MockInterview work?
                <ChevronDown
                  size={18}
                  className="shrink-0 text-blue-600 transition group-open:rotate-180"
                />
              </summary>

              <p className="mt-4 pr-8 text-sm leading-7 text-slate-500">
                Upload your resume, take a mock interview and review the
                feedback provided after your session.
              </p>
            </details>

            <details className="group rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-800">
                Can I upload my existing resume?
                <ChevronDown
                  size={18}
                  className="shrink-0 text-blue-600 transition group-open:rotate-180"
                />
              </summary>

              <p className="mt-4 pr-8 text-sm leading-7 text-slate-500">
                Yes. You can upload your resume in PDF format to begin your
                preparation.
              </p>
            </details>

            <details className="group rounded-2xl border border-slate-100 bg-white px-6 py-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-800">
                Will I receive feedback after the interview?
                <ChevronDown
                  size={18}
                  className="shrink-0 text-blue-600 transition group-open:rotate-180"
                />
              </summary>

              <p className="mt-4 pr-8 text-sm leading-7 text-slate-500">
                MockInterview is designed to provide interview feedback so you
                can review your responses and identify areas for improvement.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-br from-[#1746b8] via-blue-600 to-indigo-700 px-6 py-14 text-center shadow-2xl shadow-blue-900/15 sm:px-12 sm:py-20">
          <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-36 -right-20 h-96 w-96 rounded-full border-[45px] border-white/5" />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100">
              <Clock3 size={14} />
              Your next step starts today
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Make your next interview count.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
              Start practicing with MockInterview and prepare yourself for the
              opportunities ahead.
            </p>

            <Link
              to="/signup"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Get started
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <Link
            to="/"
            className="text-base font-bold tracking-tight text-[#172554]"
          >
            Mock<span className="text-blue-600">Interview</span>
          </Link>

          <p className="text-xs text-slate-400">
            Practice with purpose. Prepare with confidence.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Home;
