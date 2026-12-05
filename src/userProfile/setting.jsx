import React, { useState } from "react";
import {
  User,
  Bell,
  Lock,
  Mail,
  Save,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

import Sidebar from "./sidebar.jsx";

const Settings = ({ onLogout }) => {
  const [notifications, setNotifications] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.newPassword &&
      formData.newPassword !== formData.confirmPassword
    ) {
      alert("New password and confirm password do not match.");
      return;
    }

    alert("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <Sidebar onLogout={onLogout} />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 p-5 md:p-8">
          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Settings</h1>

            <p className="text-slate-500 mt-2">
              Manage your account and application preferences.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* PROFILE SETTINGS */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <User size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">Account Information</h2>

                  <p className="text-sm text-slate-500">
                    Update your personal information.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full border border-slate-200 rounded-lg py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* PASSWORD SETTINGS */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
                  <Lock size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">Change Password</h2>

                  <p className="text-sm text-slate-500">
                    Keep your account secure.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Current Password
                  </label>

                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    placeholder="Enter current password"
                    className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    New Password
                  </label>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      placeholder="Enter new password"
                      className="w-full border border-slate-200 rounded-lg p-3 pr-12 outline-none focus:border-blue-500"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Confirm New Password
                  </label>

                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm new password"
                    className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </section>

            {/* NOTIFICATION SETTINGS */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Bell size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">Notifications</h2>

                  <p className="text-sm text-slate-500">
                    Manage your notification preferences.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-medium">Email Notifications</h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Receive updates about your interviews.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={notifications}
                  onClick={() => setNotifications((prev) => !prev)}
                  className={`w-12 h-6 rounded-full relative transition ${
                    notifications ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                      notifications ? "left-7" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* SECURITY INFO */}
            <section className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-6 flex items-start gap-3">
              <ShieldCheck size={23} className="text-blue-600 shrink-0" />

              <div>
                <h3 className="font-semibold text-blue-900">
                  Account Security
                </h3>

                <p className="text-sm text-blue-700 mt-1">
                  Keep your password private and never share your account
                  credentials with anyone.
                </p>
              </div>
            </section>

            {/* SAVE BUTTON */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold flex items-center gap-2 transition"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default Settings;
