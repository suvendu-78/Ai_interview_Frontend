import { useState, useEffect } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import Swal from "sweetalert2";
import {
  Lock,
  ArrowLeft,
  Eye,
  EyeOff,
  RefreshCw,
  Mail,
  ShieldCheck,
  CheckCircle2,
  KeyRound,
  Clock,
  AlertCircle,
} from "lucide-react";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [remainingTime, setRemainingTime] = useState(300);

  const isExpired = remainingTime <= 0;

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((previousTime) => {
        if (previousTime <= 1) {
          clearInterval(timer);
          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds,
    ).padStart(2, "0")}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !token) {
      Swal.fire({
        icon: "error",
        title: "Invalid Reset Link",
        text: "Your password reset link is invalid or incomplete. Please request a new link.",
        confirmButtonColor: "#155dfc",
      });
      return;
    }

    if (isExpired) {
      Swal.fire({
        icon: "error",
        title: "Reset Link Expired",
        text: "Your password reset link has expired. Please request a new reset link.",
        confirmButtonColor: "#155dfc",
      });
      return;
    }

    if (!password || !confirmPassword) {
      Swal.fire({
        icon: "warning",
        title: "Fields Required",
        text: "Please enter and confirm your new password.",
        confirmButtonColor: "#155dfc",
      });
      return;
    }

    if (password.length < 8) {
      Swal.fire({
        icon: "warning",
        title: "Weak Password",
        text: "Your password must contain at least 8 characters.",
        confirmButtonColor: "#155dfc",
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "New password and confirm password do not match.",
        confirmButtonColor: "#155dfc",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://ai-intreview-evaluate-beta.vercel.app/api/v1/mock_interview/Reset_Password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            token,
            newPassword: password,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to reset password.");
      }

      await Swal.fire({
        icon: "success",
        title: "Password Reset Successful!",
        text:
          data.message ||
          "Your password has been updated successfully. Please login with your new password.",
        confirmButtonColor: "#155dfc",
        confirmButtonText: "Go to Login",
      });

      navigate("/Login");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Reset Failed",
        text:
          error.message || "Unable to reset your password. Please try again.",
        confirmButtonColor: "#155dfc",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex items-center justify-center md:p-6 font-sans">
      <div className="w-full max-w-[1650px] min-h-screen md:min-h-[850px] grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-white shadow-xl">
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

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight mb-5">
              Reset Your
              <span className="block text-blue-400">Password</span>
            </h1>

            <p className="text-lg lg:text-xl text-slate-200 leading-relaxed max-w-lg mt-5">
              Create a new password and get back to your account.
            </p>

            <div className="w-40 h-1.5 rounded-full bg-blue-500 my-9" />

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Mail size={24} />
                </div>
                <span className="text-lg font-semibold">
                  Enter your new password
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <Lock size={24} />
                </div>
                <span className="text-lg font-semibold">
                  Confirm your password
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <span className="text-lg font-semibold">
                  Access your account again
                </span>
              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-blue-400/30 bg-white/10 p-6">
              <div className="flex items-center gap-3">
                <Clock size={24} className="text-blue-300" />
                <span className="font-semibold text-lg">
                  Secure Password Reset
                </span>
              </div>
              <p className="text-blue-100 mt-3 leading-relaxed">
                Your password reset link is valid for only 5 minutes. Complete
                the process before the timer expires.
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center px-6 sm:px-10 lg:px-14 xl:px-16 py-12 md:py-16 bg-white overflow-hidden">
          <div
            className="absolute top-5 right-8 w-40 h-32 opacity-70"
            style={{
              backgroundImage: "radial-gradient(#dceaff 4px, transparent 4px)",
              backgroundSize: "30px 30px",
            }}
          />

          <div className="relative z-10 w-full max-w-[700px]">
            <Link
              to="/Login"
              className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold text-base sm:text-lg transition-all duration-300 hover:-translate-x-1"
            >
              <ArrowLeft size={21} />
              Back to Login
            </Link>

            <div className="mt-10 mb-7">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#080d18] tracking-tight leading-tight">
                Set New Password
              </h2>

              <p className="text-lg sm:text-xl text-gray-500 leading-relaxed mt-5">
                Your new password must be strong and secure.
              </p>

              {email && (
                <div className="mt-5 flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-blue-700">
                  <Mail size={20} />
                  <span className="text-sm sm:text-base break-all">
                    {email}
                  </span>
                </div>
              )}
            </div>

            <div
              className={`mb-7 rounded-2xl border p-5 flex items-center justify-between gap-4 ${
                isExpired
                  ? "bg-red-50 border-red-200"
                  : remainingTime <= 60
                    ? "bg-orange-50 border-orange-200"
                    : "bg-blue-50 border-blue-100"
              }`}
            >
              <div className="flex items-center gap-3">
                {isExpired ? (
                  <AlertCircle size={26} className="text-red-600 shrink-0" />
                ) : (
                  <Clock
                    size={26}
                    className={
                      remainingTime <= 60
                        ? "text-orange-600 shrink-0"
                        : "text-blue-600 shrink-0"
                    }
                  />
                )}

                <div>
                  <p
                    className={`font-bold text-sm sm:text-base ${
                      isExpired
                        ? "text-red-700"
                        : remainingTime <= 60
                          ? "text-orange-700"
                          : "text-blue-800"
                    }`}
                  >
                    {isExpired ? "Reset Link Expired" : "Time Remaining"}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    {isExpired
                      ? "Please request a new reset link."
                      : "Complete your password reset before expiry."}
                  </p>
                </div>
              </div>

              <div
                className={`text-2xl sm:text-3xl font-extrabold tabular-nums tracking-wider ${
                  isExpired
                    ? "text-red-600"
                    : remainingTime <= 60
                      ? "text-orange-600"
                      : "text-blue-700"
                }`}
              >
                {formatTime(remainingTime)}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="h-[72px] sm:h-[87px] w-full border border-gray-200 rounded-2xl flex items-center gap-4 px-5 sm:px-7 shadow-sm focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
                <Lock size={25} className="text-gray-600 shrink-0" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="New Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  disabled={isExpired || loading}
                  className="w-full h-full outline-none border-none bg-transparent text-gray-800 text-base sm:text-xl placeholder:text-gray-400 disabled:opacity-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-blue-600 transition shrink-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  disabled={isExpired}
                >
                  {showPassword ? <EyeOff size={23} /> : <Eye size={23} />}
                </button>
              </div>

              <div className="h-[72px] sm:h-[87px] w-full border border-gray-200 rounded-2xl flex items-center gap-4 px-5 sm:px-7 shadow-sm focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
                <Lock size={25} className="text-gray-600 shrink-0" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  disabled={isExpired || loading}
                  className="w-full h-full outline-none border-none bg-transparent text-gray-800 text-base sm:text-xl placeholder:text-gray-400 disabled:opacity-50"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-500 hover:text-blue-600 transition shrink-0"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  disabled={isExpired}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={23} />
                  ) : (
                    <Eye size={23} />
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading || isExpired}
                className="w-full h-[72px] sm:h-[82px] rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg sm:text-xl font-bold flex items-center justify-center gap-4 shadow-lg shadow-blue-600/15 hover:shadow-blue-600/30 hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Updating Password...
                  </>
                ) : isExpired ? (
                  <>
                    <AlertCircle size={24} />
                    Link Expired
                  </>
                ) : (
                  <>
                    <RefreshCw size={24} />
                    Reset Password
                  </>
                )}
              </button>
            </form>

            {isExpired && (
              <div className="mt-5 p-5 rounded-2xl bg-red-50 border border-red-100 text-center">
                <p className="text-red-700 font-semibold">
                  Your 5-minute reset session has expired.
                </p>
                <Link
                  to="/ForgotPassword"
                  className="inline-block mt-3 text-blue-600 font-bold hover:text-blue-800"
                >
                  Request a New Reset Link
                </Link>
              </div>
            )}

            <div className="mt-7 p-5 sm:p-6 rounded-3xl bg-blue-50 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
                <ShieldCheck size={27} />
              </div>

              <div>
                <p className="text-blue-800 text-sm sm:text-base font-semibold leading-relaxed">
                  Your password should be at least 8 characters with a mix of
                  letters, numbers and symbols.
                </p>
              </div>
            </div>

            <div className="mt-9 flex items-center justify-center gap-2 text-gray-400 text-sm">
              <KeyRound size={17} />
              Your account security is our priority.
            </div>

            <div className="mt-5 text-center text-gray-500 text-sm">
              Remember your password?{" "}
              <Link
                to="/Login"
                className="text-blue-600 font-bold hover:text-blue-800"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
