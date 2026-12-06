
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  MdBusiness,
  MdPerson,
  MdLock,
  MdVisibility,
  MdVisibilityOff,
  MdLogin,
  MdLanguage,
  MdSecurity,
} from "react-icons/md";

import { useAuth } from "../../context/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password) {
      setError("Please enter username and password.");
      return;
    }

    const result = await login(
      formData.username.trim(),
      formData.password,
      rememberMe
    );

    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E9EEF4] via-[#F5F7FA] to-[#DFE7F0] p-4 sm:p-6">

      {/* MAIN CONTAINER */}

      <div className="w-full max-w-5xl min-h-[600px] bg-white rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl shadow-[#17283F]/10 border border-white">

        {/* LEFT DARK BRANDING PANEL */}

        <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#203650] via-[#17283F] to-[#101D30] p-10 lg:p-12 text-white">

          {/* Background Decoration */}

          <div className="absolute -top-28 -right-28 w-80 h-80 rounded-full border border-[#D6B36A]/20" />

          <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full border border-[#D6B36A]/15" />

          <div className="absolute top-32 right-10 w-48 h-48 rounded-full bg-[#D6B36A]/10 blur-3xl" />

          {/* BRAND */}

          <div className="relative z-10">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-[#F7F3EA] flex items-center justify-center shadow-lg">

                <MdBusiness className="text-4xl text-[#203650]" />

              </div>

              <div>

                <h1
                  className="text-[38px] leading-tight text-white"
                  style={{ fontFamily: "'Engagement', cursive" }}
                >
                  Rudra Enterprise
                </h1>

                <p className="text-[10px] font-semibold tracking-[3px] text-[#DCC18A] uppercase">
                  Import & Customer Delivery Control
                </p>

              </div>

            </div>

            {/* CONTENT */}

            <div className="mt-20">

              <p className="text-[#D6B36A] text-xs font-bold tracking-[3px] uppercase">
                Enterprise Management System
              </p>

              <h2
                className="mt-5 text-4xl lg:text-5xl font-normal leading-tight"
                style={{ fontFamily: "'Bellefair', serif" }}
              >
                Manage Your

                <span className="block text-[#E4C88F]">
                  Business Flow.
                </span>

              </h2>

              <p className="mt-6 text-sm leading-7 text-[#C4CFDD] max-w-sm">
                One integrated platform to manage sourcing,
                production, warehouse, shipping and customer
                delivery operations.
              </p>

              <div className="mt-8 w-20 h-1 rounded-full bg-[#D6B36A]" />

            </div>

          </div>

          {/* FOOTER */}

          <div className="relative z-10">

            <div className="flex items-center gap-3 text-sm text-[#D5DFEA]">

              <MdSecurity className="text-2xl text-[#D6B36A]" />

              <span>
                Secure Access • Role Based Authorization
              </span>

            </div>

            <p className="mt-6 text-[10px] text-[#8798AC] tracking-[1.5px]">
              © 2026 RUDRA ENTERPRISE. ALL RIGHTS RESERVED.
            </p>

          </div>

        </div>

        {/* RIGHT WHITE LOGIN PANEL */}

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14 bg-white">

          {/* MOBILE BRANDING */}

          <div className="flex md:hidden items-center justify-center gap-3 mb-10">

            <div className="w-12 h-12 rounded-xl bg-[#203650] flex items-center justify-center shadow-md">

              <MdBusiness className="text-3xl text-[#E4C88F]" />

            </div>

            <div>

              <h1
                className="text-[32px] leading-tight text-[#203650]"
                style={{ fontFamily: "'Engagement', cursive" }}
              >
                Rudra Enterprise
              </h1>

              <p className="text-[9px] font-semibold tracking-[2px] text-[#A58A53] uppercase">
                Business Management System
              </p>

            </div>

          </div>

          {/* HEADING */}

          <div className="mb-9">

            <div className="w-12 h-1.5 rounded-full bg-[#C49A52] mb-6" />

            <p className="text-xs font-bold tracking-[2px] text-[#B28A45] uppercase">
              Welcome Back
            </p>

            <h2
              className="mt-3 text-4xl text-[#17283F]"
              style={{ fontFamily: "'Bellefair', serif" }}
            >
              Sign In
            </h2>

            <p className="mt-2 text-sm text-[#8490A0]">
              Enter your credentials to access your account.
            </p>

          </div>

          {/* LOGIN FORM */}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* USERNAME */}

            <div>

              <label className="block text-sm font-semibold text-[#26374B] mb-2">
                Username
              </label>

              <div className="relative">

                <MdPerson className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]" />

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] placeholder:text-[#A0AABA] outline-none transition-all focus:border-[#C49A52] focus:bg-white focus:ring-4 focus:ring-[#C49A52]/10"
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label className="block text-sm font-semibold text-[#26374B] mb-2">
                Password
              </label>

              <div className="relative">

                <MdLock className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full h-12 pl-12 pr-12 rounded-xl border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] placeholder:text-[#A0AABA] outline-none transition-all focus:border-[#C49A52] focus:bg-white focus:ring-4 focus:ring-[#C49A52]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-[#8996A8] hover:text-[#B28A45] transition"
                >
                  {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </button>

              </div>

            </div>

            {/* REMEMBER ME */}

            <div>

              <label className="flex items-center gap-2 text-sm text-[#758195] cursor-pointer">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#C49A52]"
                />

                Remember me

              </label>

            </div>

            {/* ERROR MESSAGE */}

            {error && (

              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                {error}
              </div>

            )}

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#CDA75F] to-[#B88C43] text-white text-sm font-bold shadow-lg shadow-[#C49A52]/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 hover:from-[#D7B46F] hover:to-[#C49A52] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
            >

              {loading ? (

                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                  Signing In...
                </>

              ) : (

                <>
                  <MdLogin className="text-xl" />

                  Sign In to Dashboard
                </>

              )}

            </button>

          </form>

          {/* FOOTER */}

          <div className="mt-9 pt-6 border-t border-[#E8EDF2] flex items-center justify-between">

            <div className="flex items-center gap-2 text-xs text-[#8490A0]">

              <MdSecurity className="text-lg text-[#C49A52]" />

              Secure Login

            </div>

            <div className="flex items-center gap-2 text-xs text-[#8490A0]">

              <MdLanguage className="text-lg text-[#C49A52]" />

              English

            </div>

          </div>

          <p className="md:hidden mt-8 text-center text-[10px] text-[#A0AABA]">
            © 2026 RUDRA ENTERPRISE. ALL RIGHTS RESERVED.
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;
