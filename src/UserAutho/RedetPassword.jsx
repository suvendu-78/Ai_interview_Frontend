import { useState } from "react";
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
        "https://ai-intreview-a949n5z11-suvendubehera198-1087s-projects.vercel.app/api/v1/mock_interview/Reset_Password",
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

            <div className="mt-10 mb-9">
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
                  className="w-full h-full outline-none border-none bg-transparent text-gray-800 text-base sm:text-xl placeholder:text-gray-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-blue-600 transition shrink-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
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
                  className="w-full h-full outline-none border-none bg-transparent text-gray-800 text-base sm:text-xl placeholder:text-gray-400"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-500 hover:text-blue-600 transition shrink-0"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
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
                disabled={loading}
                className="w-full h-[72px] sm:h-[82px] rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg sm:text-xl font-bold flex items-center justify-center gap-4 shadow-lg shadow-blue-600/15 hover:shadow-blue-600/30 hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Updating Password...
                  </>
                ) : (
                  <>
                    <RefreshCw size={24} />
                    Reset Password
                  </>
                )}
              </button>
            </form>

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
