import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setCollapsed(window.innerWidth < 768);
    };

    // Initial screen check
    handleResize();

    // Listen for screen resize
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleSidebar = () => {
    setCollapsed((prev) => !prev);
  };

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#F5F0E8]">

      {/* SIDEBAR */}
      <Sidebar collapsed={collapsed} />

      {/* MAIN CONTENT */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

        <Header onMenuClick={toggleSidebar} />

        <main className="flex-1 overflow-y-auto p-3 sm:p-5 lg:p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default MainLayout;