import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  MdBusiness,
  MdMenu,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdLogout,
  MdSettings,
  MdPerson,
} from "react-icons/md";

import { useAuth } from "../../context/AuthContext";

const Header = ({ onMenuClick }) => {
  const [showProfile, setShowProfile] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowProfile(false);
    navigate("/login", { replace: true });
  };

  const firstLetter =
    user?.full_name?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="w-full h-[80px] shrink-0 bg-white border-b border-[#E8E5E1] shadow-sm relative z-50">

      <div className="h-full px-2 sm:px-3 lg:px-4 flex items-center justify-between">

        {/* LEFT SECTION */}
        <div className="flex items-center gap-4 sm:gap-3 min-w-0">

          {/* MENU BUTTON */}
          <button
            onClick={onMenuClick}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#783B35] hover:bg-[#F8F2F0] transition-all duration-200 shrink-0"
            aria-label="Toggle Sidebar"
          >
            <MdMenu size={30} />
          </button>

          {/* BRAND */}
          <div className="flex items-center gap-3 min-w-0">

            {/* COMPANY NAME */}
            <div className="min-w-0 flex items-center gap-3 whitespace-nowrap">

  <h1
    className="text-[25px] sm:text-[30px] lg:text-[45px] font-thin text-[#783B35] leading-none"
    style={{ fontFamily: "'Engagement', sans-serif" }}
  >
    Rudra <span className="text-[#A77B50]">Enterprise</span>
  </h1>

  <span
    className="hidden sm:block text-[9px] lg:text-[14px] font-body text-[#8A817C] tracking-[1.5px] uppercase border-l border-[#D8CCC5] pl-3"
    style={{ fontFamily: "'DM Sans', sans-serif" }}
  >
    Import & Customer Delivery Control
  </span>

</div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* PROFILE */}
          <div className="relative">

            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-3 rounded-xl px-2 sm:px-3 py-2 hover:bg-[#F8F5F3] transition-all duration-200"
            >

              {/* AVATAR */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#A77B50] text-white flex items-center justify-center text-lg font-semibold shadow-sm">
                {firstLetter}
              </div>

              {/* USER DETAILS */}
              <div className="hidden sm:block text-left">

                <p className="text-[15px] font-semibold text-[#30352D] leading-tight">
                  {user?.full_name || "User"}
                </p>

                <p className="text-[12px] text-[#8A817C] uppercase mt-1">
                  {user?.role || "Staff"}
                </p>

              </div>

              {/* ARROW */}
              {showProfile ? (
                <MdKeyboardArrowUp
                  size={21}
                  className="text-[#783B35]"
                />
              ) : (
                <MdKeyboardArrowDown
                  size={21}
                  className="text-[#783B35]"
                />
              )}

            </button>

            {/* PROFILE DROPDOWN */}
            {showProfile && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowProfile(false)}
                />

                <div className="absolute right-0 top-14 w-64 bg-white rounded-xl shadow-xl border border-[#EAE5E0] overflow-hidden z-50">

                  {/* USER INFO */}
                  <div className="px-4 py-4 border-b border-[#EEE9E5]">

                    <p className="text-sm font-semibold text-[#783B35]">
                      {user?.full_name || "User"}
                    </p>

                    <p className="text-xs text-[#8A817C] mt-1">
                      {user?.email || user?.username || ""}
                    </p>

                    <span className="inline-block mt-2 px-2.5 py-1 rounded-md bg-[#F5EFEB] text-[#783B35] text-[10px] font-bold uppercase">
                      {user?.role || "Staff"}
                    </span>

                  </div>

                  {/* MENU */}
                  <div className="p-2">

                    <button
                      onClick={() => setShowProfile(false)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#44403D] hover:bg-[#F8F2F0] transition"
                    >
                      <MdPerson size={19} className="text-[#783B35]" />
                      My Profile
                    </button>

                    <button
                      onClick={() => setShowProfile(false)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#44403D] hover:bg-[#F8F2F0] transition"
                    >
                      <MdSettings size={19} className="text-[#783B35]" />
                      Account Settings
                    </button>

                  </div>

                  {/* LOGOUT */}
                  <div className="p-2 border-t border-[#EEE9E5]">

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#783B35] hover:bg-[#F8F2F0] transition"
                    >
                      <MdLogout size={19} />
                      Logout
                    </button>

                  </div>

                </div>
              </>
            )}

          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;