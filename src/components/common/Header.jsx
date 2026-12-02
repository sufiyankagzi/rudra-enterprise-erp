import { useState } from "react";

import {
  MdLanguage,
  MdNotificationsNone,
  MdAccountCircle,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdMenu,
  MdClose,
  MdLogout,
  MdSettings,
  MdPerson,
  MdBusiness,
} from "react-icons/md";

const Header = () => {
  const [language, setLanguage] = useState("English");
  const [showLanguage, setShowLanguage] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleLanguage = () => {
    setShowLanguage(!showLanguage);
    setShowProfile(false);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
    setShowLanguage(false);
  };

  return (
    <header className="w-full bg-white border-b border-slate-200 shadow-sm">

      {/* MAIN HEADER */}

      <div className="min-h-[82px] px-4 lg:px-7 flex items-center justify-between gap-4">

        {/* LEFT SECTION */}

        <div className="flex items-center gap-3 min-w-0">

          {/* LOGO ICON */}

          <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102944] text-white shadow-md">
            <MdBusiness className="text-3xl" />
          </div>

          {/* COMPANY NAME */}

          <div className="min-w-0">

            <h1 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-[#102944] tracking-wide leading-tight">
              RUDRA ENTERPRISE
            </h1>

            <p className="text-[10px] sm:text-xs lg:text-sm font-semibold text-[#0e9e91] tracking-wider mt-1">
              IMPORT & CUSTOMER DELIVERY CONTROL
            </p>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">

          {/* LANGUAGE DROPDOWN */}

          <div className="relative">

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 sm:gap-2 rounded-lg border border-slate-200 px-2.5 sm:px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-teal-500 transition"
            >
              <MdLanguage className="text-xl text-[#0e9e91]" />

              <span className="hidden sm:block">
                {language === "English" ? "English" : "中文"}
              </span>

              <MdKeyboardArrowDown className="text-lg" />
            </button>

            {showLanguage && (
              <div className="absolute right-0 top-12 w-40 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-1">

                <button
                  onClick={() => {
                    setLanguage("English");
                    setShowLanguage(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-teal-50 text-sm font-medium text-slate-700"
                >
                  🇬🇧 English
                </button>

                <button
                  onClick={() => {
                    setLanguage("Chinese");
                    setShowLanguage(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-teal-50 text-sm font-medium text-slate-700"
                >
                  🇨🇳 中文 Chinese
                </button>

              </div>
            )}

          </div>

          {/* NOTIFICATION */}

          <button className="relative h-10 w-10 flex items-center justify-center rounded-lg text-[#102944] hover:bg-slate-100 transition">

            <MdNotificationsNone className="text-2xl" />

            <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
              3
            </span>

          </button>

          {/* PROFILE */}

          <div className="relative">

            <button
              onClick={toggleProfile}
              className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-slate-50 transition"
            >

              <div className="h-10 w-10 rounded-full bg-[#102944] text-white flex items-center justify-center">
                <MdAccountCircle className="text-3xl" />
              </div>

              <div className="hidden sm:block text-left">

                <p className="text-sm font-bold text-[#102944]">
                  Admin
                </p>

                <p className="text-[11px] text-slate-500">
                  Administrator
                </p>

              </div>

              {showProfile ? (
                <MdKeyboardArrowUp className="text-xl text-slate-500" />
              ) : (
                <MdKeyboardArrowDown className="text-xl text-slate-500" />
              )}

            </button>

            {showProfile && (
              <div className="absolute right-0 top-14 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2">

                <div className="px-3 py-3 border-b border-slate-100 mb-1">

                  <p className="text-sm font-bold text-[#102944]">
                    Admin
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    admin@rudraenterprise.com
                  </p>

                </div>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-teal-50 text-sm text-slate-700">
                  <MdPerson className="text-lg" />
                  My Profile
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-teal-50 text-sm text-slate-700">
                  <MdSettings className="text-lg" />
                  Account Settings
                </button>

                <div className="border-t border-slate-100 my-1"></div>

                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 text-sm text-red-600">
                  <MdLogout className="text-lg" />
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* BOTTOM NAVIGATION INFO */}

      <div className="hidden md:flex items-center gap-3 px-7 py-2 bg-[#102944] text-white text-xs font-medium">

        <span className="text-teal-300">BUSINESS FLOW</span>

        <span className="text-slate-500">|</span>

        <span>China Sourcing</span>

        <span className="text-teal-400">→</span>

        <span>Factory Order</span>

        <span className="text-teal-400">→</span>

        <span>Production</span>

        <span className="text-teal-400">→</span>

        <span>Warehouse</span>

        <span className="text-teal-400">→</span>

        <span>Shipping</span>

        <span className="text-teal-400">→</span>

        <span>India Delivery</span>

        <div className="ml-auto flex items-center gap-2 text-teal-300">
          <span className="h-2 w-2 rounded-full bg-teal-400"></span>
          System Online
        </div>

      </div>

    </header>
  );
};

export default Header;