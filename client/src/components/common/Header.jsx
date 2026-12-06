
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

import { useAuth } from "../../context/useAuth";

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
    <header className="w-full h-[80px] shrink-0 bg-white border-b border-[#DFE6EE] shadow-sm relative z-50">

      <div className="h-full px-2 sm:px-3 lg:px-5 flex items-center justify-between">

        {/* LEFT SECTION */}

        <div className="flex items-center gap-3 sm:gap-4 min-w-0">

          {/* MENU BUTTON */}

          <button
            onClick={onMenuClick}
            className="w-10 h-10 flex items-center justify-center rounded-xl text-[#203650] hover:bg-[#EDF2F7] hover:text-[#B28A45] transition-all duration-200 shrink-0"
            aria-label="Toggle Sidebar"
          >
            <MdMenu size={30} />
          </button>

          {/* BRAND */}

          <div className="flex items-center gap-3 min-w-0">

            <div className="min-w-0 flex items-center gap-3 whitespace-nowrap">

              <h1
                className="text-[25px] sm:text-[30px] lg:text-[40px] font-thin text-[#203650] leading-none"
                style={{ fontFamily: "'Engagement', sans-serif" }}
              >
                Rudra <span className="text-[#B28A45]">Enterprise</span>
              </h1>

              <span
                className="hidden sm:block text-[9px] lg:text-[12px] font-medium text-[#8490A0] tracking-[1.5px] uppercase border-l border-[#DCE3EB] pl-3"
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
              className="flex items-center gap-3 rounded-xl px-2 sm:px-3 py-2 hover:bg-[#F1F5F9] transition-all duration-200"
              aria-expanded={showProfile}
            >

              {/* AVATAR */}

              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#203650] to-[#304B67] text-[#E8CC8D] flex items-center justify-center text-lg font-semibold shadow-sm border border-[#D6B36A]/30">
                {firstLetter}
              </div>

              {/* USER DETAILS */}

              <div className="hidden sm:block text-left">

                <p className="text-[14px] font-semibold text-[#203650] leading-tight">
                  {user?.full_name || "User"}
                </p>

                <p className="text-[11px] text-[#9A855F] uppercase mt-1 font-semibold tracking-wide">
                  {user?.role || "Staff"}
                </p>

              </div>

              {/* ARROW */}

              {showProfile ? (
                <MdKeyboardArrowUp
                  size={21}
                  className="text-[#B28A45]"
                />
              ) : (
                <MdKeyboardArrowDown
                  size={21}
                  className="text-[#203650]"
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

                <div className="absolute right-0 top-14 w-64 bg-white rounded-2xl shadow-xl shadow-[#17283F]/10 border border-[#E2E8F0] overflow-hidden z-50">

                  {/* USER INFO */}

                  <div className="px-4 py-4 bg-gradient-to-r from-[#F3F6FA] to-white border-b border-[#E8EDF2]">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full bg-[#203650] text-[#E8CC8D] flex items-center justify-center text-base font-bold">
                        {firstLetter}
                      </div>

                      <div className="min-w-0">

                        <p className="text-sm font-semibold text-[#203650] truncate">
                          {user?.full_name || "User"}
                        </p>

                        <p className="text-xs text-[#8490A0] mt-1 truncate">
                          {user?.email || user?.username || ""}
                        </p>

                      </div>

                    </div>

                    <span className="inline-block mt-3 px-2.5 py-1 rounded-md bg-[#F5EFDF] text-[#9B793D] text-[10px] font-bold uppercase tracking-wide">
                      {user?.role || "Staff"}
                    </span>

                  </div>

                  {/* MENU */}

                  <div className="p-2">

                    <button
                      onClick={() => setShowProfile(false)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#40516A] hover:bg-[#EEF3F8] hover:text-[#203650] transition"
                    >
                      <MdPerson size={19} className="text-[#B28A45]" />
                      My Profile
                    </button>

                    <button
                      onClick={() => setShowProfile(false)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#40516A] hover:bg-[#EEF3F8] hover:text-[#203650] transition"
                    >
                      <MdSettings size={19} className="text-[#B28A45]" />
                      Account Settings
                    </button>

                  </div>

                  {/* LOGOUT */}

                  <div className="p-2 border-t border-[#E8EDF2]">

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#C05252] hover:bg-[#FFF1F1] transition"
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
