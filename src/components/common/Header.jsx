import { useState } from "react";

import {
  MdLanguage,
  MdNotificationsNone,
  MdAccountCircle,
  MdKeyboardArrowDown,
} from "react-icons/md";

const Header = () => {

  const [language, setLanguage] = useState("English");
  const [showLanguage, setShowLanguage] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (

    <header className="w-full min-h-[85px] bg-white border-b border-slate-200 shadow-sm px-6 py-3 flex items-center justify-between gap-4">

      {/* LEFT SECTION */}

      <div className="flex flex-col gap-1">

        <h1 className="text-2xl font-extrabold text-[#102944] tracking-wide">
          RUDRA ENTERPRISE
          <span className="text-[#0e9e91]"> — </span>
          IMPORT & CUSTOMER DELIVERY CONTROL
        </h1>

        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">

          <span>China Sourcing</span>
          <span className="text-teal-600">|</span>

          <span>Factory Order</span>
          <span className="text-teal-600">|</span>

          <span>Production</span>
          <span className="text-teal-600">|</span>

          <span>Warehouse</span>
          <span className="text-teal-600">|</span>

          <span>Shipping</span>
          <span className="text-teal-600">|</span>

          <span>India Delivery</span>

        </div>

      </div>


      {/* RIGHT SECTION */}

      <div className="flex items-center gap-6 shrink-0">

        {/* LANGUAGE */}

        <div className="relative">

          <button
            onClick={() => {
              setShowLanguage(!showLanguage);
              setShowProfile(false);
            }}

            className="flex items-center gap-2 border border-slate-200 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >

            <MdLanguage className="text-xl" />

            {language === "English" ? "English / 中文" : "中文 / English"}

            <MdKeyboardArrowDown />

          </button>


          {showLanguage && (

            <div className="absolute right-0 top-12 w-40 bg-white border border-slate-200 rounded-lg shadow-xl z-50 p-1">

              <button
                onClick={() => {
                  setLanguage("English");
                  setShowLanguage(false);
                }}
                className="w-full text-left px-3 py-2.5 rounded-md hover:bg-teal-50 text-sm"
              >
                English
              </button>

              <button
                onClick={() => {
                  setLanguage("Chinese");
                  setShowLanguage(false);
                }}
                className="w-full text-left px-3 py-2.5 rounded-md hover:bg-teal-50 text-sm"
              >
                中文 Chinese
              </button>

            </div>

          )}

        </div>


        {/* NOTIFICATION */}

        <button className="relative text-3xl text-[#102944]">

          <MdNotificationsNone />

          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
            3
          </span>

        </button>


        {/* ADMIN PROFILE */}

        <div className="relative">

          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowLanguage(false);
            }}

            className="flex items-center gap-2 text-[#102944] font-semibold"
          >

            <MdAccountCircle className="text-4xl" />

            <span>Admin</span>

            <MdKeyboardArrowDown />

          </button>


          {showProfile && (

            <div className="absolute right-0 top-12 w-48 bg-white border border-slate-200 rounded-lg shadow-xl z-50 p-1">

              <button className="w-full text-left px-3 py-2.5 rounded-md hover:bg-teal-50 text-sm">
                My Profile
              </button>

              <button className="w-full text-left px-3 py-2.5 rounded-md hover:bg-teal-50 text-sm">
                Account Settings
              </button>

              <button className="w-full text-left px-3 py-2.5 rounded-md hover:bg-red-50 text-red-600 text-sm">
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </header>

  );
};

export default Header;