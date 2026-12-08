import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Mail,
  ArrowLeft,
  Send,
  ShieldCheck,
  Link2,
  CheckCircle2,
} from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your registered email address.",
        confirmButtonColor: "#155dfc",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://ai-intreview-a949n5z11-suvendubehera198-1087s-projects.vercel.app/api/v1/mock_interview/Forget_Password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send reset link");
      }

      await Swal.fire({
        icon: "success",
        title: "Reset Link Sent!",
        text:
          data.message ||
          "Please check your email for the password reset link.",
        confirmButtonColor: "#155dfc",
        confirmButtonText: "OK",
      });

      setEmail("");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Something Went Wrong",
        text:
          error.message || "Unable to send the reset link. Please try again.",
        confirmButtonColor: "#155dfc",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex items-center justify-center p-0 md:p-6 font-sans">
      <div className="w-full max-w-[1650px] min-h-screen md:min-h-[850px] grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-white shadow-xl">
        {/* LEFT SECTION */}

        <div
          className="hidden md:flex relative items-center px-10 lg:px-16 xl:px-20 py-16 text-white overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(110deg, rgba(8,26,55,0.95), rgba(12,37,75,0.88)), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')",
          }}
        >
          <div className="absolute top-0 left-0 w-36 h-32 bg-blue-600 [clip-path:polygon(0_0,100%_0,0_100%)]" />

          <div className="relative z-10 w-full">
            <span className="block text-blue-300 text-base font-bold tracking-[2px] mb-10">
              WELCOME BACK
            </span>

            <h1 className="text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.1] tracking-tight mb-5">
              Forgot
              <span className="block text-blue-400">Password?</span>
            </h1>

            <p className="text-lg lg:text-xl xl:text-2xl text-slate-200 leading-relaxed max-w-lg mt-5">
              Don't worry! Enter your email address and we'll send you a reset
              link.
            </p>

            <div className="w-32 h-1.5 rounded-full bg-blue-500 my-9" />

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Mail size={23} />
                </div>
                <span className="text-lg font-semibold">Check your email</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Link2 size={23} />
                </div>
                <span className="text-lg font-semibold">
                  Click the reset link
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <ShieldCheck size={23} />
                </div>
                <span className="text-lg font-semibold">
                  Get back to your account
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}

        <div className="relative flex items-center justify-center px-6 sm:px-10 lg:px-14 xl:px-20 py-12 md:py-16 bg-white overflow-hidden">
          {/* DOT PATTERN */}

          <div
            className="absolute top-5 right-8 w-32 h-28 opacity-70"
            style={{
              backgroundImage: "radial-gradient(#dceaff 4px, transparent 4px)",
              backgroundSize: "25px 25px",
            }}
          />

          <div className="relative z-10 w-full max-w-[690px]">
            {/* BACK TO LOGIN */}

            <Link
              to="/Login"
              className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold text-base sm:text-lg transition-all duration-300 hover:-translate-x-1"
            >
              <ArrowLeft size={21} />
              Back to Login
            </Link>

            {/* HEADING */}

            <div className="mt-10 md:mt-12 mb-10">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#080d18] tracking-tight leading-tight">
                Reset Your Password
              </h2>

              <p className="text-lg sm:text-xl text-gray-500 leading-relaxed mt-5">
                Enter your email address and we'll send you a password reset
                link.
              </p>
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit}>
              <div className="h-[75px] sm:h-[87px] w-full border border-gray-200 rounded-2xl flex items-center gap-4 px-5 sm:px-7 shadow-sm focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
                <Mail size={24} className="text-gray-500 shrink-0" />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-full outline-none border-none bg-transparent text-gray-800 text-base sm:text-xl placeholder:text-gray-400"
                />
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-[75px] sm:h-[87px] mt-7 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg sm:text-xl font-bold flex items-center justify-center gap-4 shadow-lg shadow-blue-600/15 hover:shadow-blue-600/30 hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={22} />
                    Send Reset Link
                  </>
                )}
              </button>
            </form>

            {/* DIVIDER */}

            <div className="flex items-center gap-6 my-9 text-gray-500">
              <span className="flex-1 h-px bg-gray-200" />
              <span className="text-base">OR</span>
              <span className="flex-1 h-px bg-gray-200" />
            </div>

            {/* LOGIN LINK */}

            <div className="flex flex-wrap items-center justify-center gap-3 text-gray-500 text-base sm:text-lg">
              <span>Remember your password?</span>

              <Link
                to="/Login"
                className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
              >
                Sign In
              </Link>
            </div>

            {/* SECURITY */}

            <div className="mt-12 flex items-center justify-center gap-2 text-gray-400 text-sm">
              <CheckCircle2 size={18} />
              Your account security is our priority.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
