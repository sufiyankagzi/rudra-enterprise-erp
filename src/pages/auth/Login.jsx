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

import { useAuth } from "../../context/AuthContext";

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
      formData.password
    );

    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F3ED] p-4 sm:p-6">

      <div className="w-full max-w-5xl min-h-[600px] bg-white rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl shadow-[#783B35]/10">

        {/* LEFT BRANDING SECTION */}

        <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#783B35] via-[#65312D] to-[#482522] p-10 lg:p-12 text-white">

          {/* Background Decorations */}

          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-white/10" />

          <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full border border-white/10" />

          <div className="absolute top-28 right-10 w-48 h-48 rounded-full bg-[#D8C5A6]/10 blur-3xl" />

          {/* Brand */}

          <div className="relative z-10">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-[#F5F3ED] flex items-center justify-center shadow-lg">
                <MdBusiness className="text-4xl text-[#783B35]" />
              </div>

              <div>
                <h1
                  className="text-[38px] leading-tight text-white"
                  style={{ fontFamily: "'Engagement', cursive" }}
                >
                  Rudra Enterprise
                </h1>

                <p className="text-[10px] font-semibold tracking-[3px] text-[#E4CDBA] uppercase">
                  Import & Customer Delivery Control
                </p>
              </div>

            </div>

            {/* Main Content */}

            <div className="mt-20">

              <p className="text-[#E4CDBA] text-xs font-bold tracking-[3px] uppercase">
                Enterprise Management System
              </p>

              <h2
                className="mt-5 text-4xl lg:text-5xl font-normal leading-tight"
                style={{ fontFamily: "'Bellefair', serif" }}
              >
                Manage Your

                <span className="block text-[#E8C7A5]">
                  Business Flow.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-white/75 max-w-sm">
                One integrated platform to manage sourcing,
                production, warehouse, shipping and customer
                delivery operations.
              </p>

            </div>

          </div>

          {/* Left Footer */}

          <div className="relative z-10">

            <div className="flex items-center gap-3 text-sm text-white/80">
              <MdSecurity className="text-2xl text-[#E8C7A5]" />

              <span>
                Secure Access • Role Based Authorization
              </span>
            </div>

            <p className="mt-6 text-[10px] text-white/50 tracking-[1.5px]">
              © 2026 RUDRA ENTERPRISE. ALL RIGHTS RESERVED.
            </p>

          </div>

        </div>

        {/* RIGHT LOGIN SECTION */}

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">

          {/* MOBILE BRANDING */}

          <div className="flex md:hidden items-center justify-center gap-3 mb-10">

            <div className="w-12 h-12 rounded-xl bg-[#783B35] flex items-center justify-center shadow-md">
              <MdBusiness className="text-3xl text-white" />
            </div>

            <div>
              <h1
                className="text-[32px] leading-tight text-[#783B35]"
                style={{ fontFamily: "'Engagement', cursive" }}
              >
                Rudra Enterprise
              </h1>

              <p className="text-[9px] font-semibold tracking-[2px] text-[#8A8A80] uppercase">
                Business Management System
              </p>
            </div>

          </div>

          {/* Heading */}

          <div className="mb-9">

            <div className="w-12 h-1.5 rounded-full bg-[#783B35] mb-6" />

            <p className="text-xs font-bold tracking-[2px] text-[#783B35] uppercase">
              Welcome Back
            </p>

            <h2
              className="mt-3 text-4xl text-[#783B35]"
              style={{ fontFamily: "'Bellefair', serif" }}
            >
              Sign In
            </h2>

            <p className="mt-2 text-sm text-[#8A8A80]">
              Enter your credentials to access your account.
            </p>

          </div>

          {/* Login Form */}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* USERNAME */}

            <div>

              <label className="block text-sm font-semibold text-[#30352D] mb-2">
                Username
              </label>

              <div className="relative">

                <MdPerson className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-[#8A8A80]" />

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#E5E1D8] bg-[#F9F8F4] text-sm text-[#30352D] outline-none transition-all focus:border-[#783B35] focus:bg-white focus:ring-4 focus:ring-[#783B35]/10"
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label className="block text-sm font-semibold text-[#30352D] mb-2">
                Password
              </label>

              <div className="relative">

                <MdLock className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-[#8A8A80]" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full h-12 pl-12 pr-12 rounded-xl border border-[#E5E1D8] bg-[#F9F8F4] text-sm text-[#30352D] outline-none transition-all focus:border-[#783B35] focus:bg-white focus:ring-4 focus:ring-[#783B35]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-[#8A8A80] hover:text-[#783B35] transition"
                >
                  {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                </button>

              </div>

            </div>

            {/* REMEMBER ME */}

            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 text-sm text-[#8A8A80] cursor-pointer">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#783B35]"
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
              className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#783B35] to-[#5D302C] text-white text-sm font-semibold shadow-lg shadow-[#783B35]/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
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

          {/* Footer */}

          <div className="mt-9 pt-6 border-t border-[#E5E1D8] flex items-center justify-between">

            <div className="flex items-center gap-2 text-xs text-[#8A8A80]">
              <MdSecurity className="text-lg text-[#783B35]" />
              Secure Login
            </div>

            <div className="flex items-center gap-2 text-xs text-[#8A8A80]">
              <MdLanguage className="text-lg text-[#783B35]" />
              English
            </div>

          </div>

          <p className="md:hidden mt-8 text-center text-[10px] text-[#8A8A80]">
            © 2026 RUDRA ENTERPRISE. ALL RIGHTS RESERVED.
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;