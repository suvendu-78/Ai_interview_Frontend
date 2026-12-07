import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Zap,
  ChartNoAxesColumnIncreasing,
  Trophy,
} from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Input References
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;

    if (!email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Details",
        text: "Please enter email and password",
        confirmButtonColor: "#2563eb",
      });
      return;
    }

    const loginData = {
      email,
      password,
      remember,
    };

    try {
      setLoading(true);

      const response = await fetch(
        "https://ai-intreview-a949n5z11-suvendubehera198-1087s-projects.vercel.app/api/v1/mock_interview/Login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(loginData),
        },
      );

      const result = await response.json();

      // Backend Error Handling
      if (!response.ok) {
        await Swal.fire({
          icon: "error",
          title: "Login Failed!",
          text: result.message || "Something went wrong!",
          confirmButtonText: "OK",
          confirmButtonColor: "#2563eb",
        });

        return;
      }

      // Login Success Popup
      const popup = await Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: result.message || "Welcome back!",
        confirmButtonText: "OK",
        confirmButtonColor: "#2563eb",
        allowOutsideClick: false,
      });

      // Redirect after clicking OK
      if (popup.isConfirmed) {
        navigate("/OTPVerification", {
          state: {
            email: email,
          },
        });
      }
    } catch (error) {
      console.error("Login Error:", error);

      await Swal.fire({
        icon: "error",
        title: "Server Error!",
        text: "Unable to connect to the server. Please try again.",
        confirmButtonColor: "#2563eb",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fc] px-4 py-5 md:px-8">
      <main className="max-w-[1400px] mx-auto grid lg:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.07)] border border-gray-100 min-h-[720px]">
        {/* Left Hero Section */}
        <section
          className="relative min-h-[480px] lg:min-h-full bg-cover bg-center flex items-center"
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

          <div className="relative z-10 p-8 md:p-14 lg:p-12 xl:p-16 text-white">
            <span className="text-blue-300 text-sm font-semibold tracking-widest uppercase">
              Welcome Back
            </span>

            <h2 className="text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.1] mt-7 mb-6">
              Welcome
              <br />
              <span className="text-blue-400">Back!</span>
            </h2>

            <p className="text-gray-300 text-lg md:text-xl max-w-md leading-relaxed">
              Continue your journey to crack your dream interview.
            </p>

            <div className="w-28 h-1 bg-blue-500 rounded-full mt-7 mb-8" />

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                  <Zap size={23} />
                </div>
                <span className="text-lg font-medium">Practice with AI</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                  <ChartNoAxesColumnIncreasing size={23} />
                </div>
                <span className="text-lg font-medium">Track Your Progress</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                  <Trophy size={23} />
                </div>
                <span className="text-lg font-medium">Get Better, Faster</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right Login Section */}
        <section className="relative flex items-center justify-center px-6 py-14 md:px-12 lg:px-14 xl:px-16">
          {/* Decorative Dots */}
          <div className="absolute top-8 right-8 grid grid-cols-5 gap-3 opacity-50">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className="w-2 h-2 rounded-full bg-blue-200" />
            ))}
          </div>

          <div className="w-full max-w-[510px] relative z-10">
            {/* Heading */}
            <div className="mb-10">
              <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-5">
                Login to Your Account
              </span>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-950 mb-3">
                Sign in
              </h2>

              <p className="text-gray-500 text-lg">
                Welcome back! Please enter your details.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="relative">
                <Mail
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                  size={21}
                />

                <input
                  ref={emailRef}
                  type="email"
                  placeholder="Email Address"
                  required
                  disabled={loading}
                  className="w-full border border-gray-200 rounded-2xl py-5 pl-14 pr-5 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition text-gray-800 disabled:bg-gray-100"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
                  size={21}
                />

                <input
                  ref={passwordRef}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  disabled={loading}
                  className="w-full border border-gray-200 rounded-2xl py-5 pl-14 pr-14 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition text-gray-800 disabled:bg-gray-100"
                />

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                >
                  {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
                </button>
              </div>

              {/* Remember and Forgot Password */}
              <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-3 text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    disabled={loading}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-5 h-5 accent-blue-600"
                  />

                  <span className="text-sm md:text-base">Remember me</span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-blue-600 font-medium text-sm md:text-base hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full text-white font-semibold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg ${
                  loading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                }`}
              >
                {loading ? "Please Wait..." : "Sign In"}

                {!loading && <ArrowRight size={22} />}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-5 my-9">
              <div className="h-px bg-gray-200 flex-1" />
              <span className="text-gray-500 text-sm">OR</span>
              <div className="h-px bg-gray-200 flex-1" />
            </div>

            {/* Google Login */}
            <button
              type="button"
              className="w-full border border-gray-300 hover:border-blue-400 hover:bg-blue-50/30 rounded-2xl py-4 flex items-center justify-center gap-3 font-semibold text-gray-800 transition"
            >
              <span className="text-2xl font-bold text-blue-600">G</span>
              Continue with Google
            </button>

            {/* Signup Link */}
            <p className="text-center text-gray-500 mt-10">
              New to MockInterview?
              <Link
                to="/signup"
                className="ml-2 text-blue-600 font-semibold hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Login;
