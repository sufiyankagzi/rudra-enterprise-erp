
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  MdDashboard,
  MdPeople,
  MdLayers,
  MdBusiness,
  MdCheckCircle,
  MdShoppingCart,
  MdDescription,
  MdSettings,
  MdInventory,
  MdLocalShipping,
  MdReceipt,
  MdBarChart,
  MdKeyboardArrowDown,
  MdChevronRight,
  MdMenu,
  MdClose,
  MdWarehouse,
  MdAssignment,
  MdPayments,
  MdVerified,
  MdFactory,
  MdAssessment,
} from "react-icons/md";

const menuGroups = [
  {
    title: "Dashboard",
    icon: MdDashboard,
    path: "/dashboard",
    type: "link",
  },
  {
    title: "Customer & Enquiry",
    icon: MdPeople,
    path: "/entries/enquiry",
    type: "link",
  },
  {
    title: "Masters",
    icon: MdLayers,
    type: "group",
    children: [
      { title: "Customer Master", path: "/masters/customers", icon: MdPeople },
      { title: "Product Catalogue", path: "/masters/products", icon: MdInventory },
      { title: "Supplier Master", path: "/masters/suppliers", icon: MdBusiness },
      { title: "Factory Master", path: "/masters/factories", icon: MdFactory },
    ],
  },
  {
    title: "Entries",
    icon: MdAssignment,
    type: "group",
    children: [
      { title: "Sample Approval", path: "/entries/samples", icon: MdCheckCircle },
      { title: "Purchase Orders", path: "/entries/purchase-orders", icon: MdShoppingCart },
      { title: "Agreements", path: "/entries/agreements", icon: MdDescription },
      { title: "Payments", path: "/entries/payments", icon: MdPayments },
    ],
  },
  {
    title: "Operations",
    icon: MdSettings,
    type: "group",
    children: [
      { title: "Production Tracking", path: "/operations/production", icon: MdFactory },
      { title: "Packing & Carton Proof", path: "/operations/packing", icon: MdInventory },
      { title: "Quality Inspection", path: "/operations/quality", icon: MdVerified },
      { title: "China Warehouse", path: "/operations/china-warehouse", icon: MdWarehouse },
      { title: "Freight & Container", path: "/operations/shipping", icon: MdLocalShipping },
      { title: "Import & Customs", path: "/operations/customs", icon: MdDescription },
      { title: "India Warehouse", path: "/operations/india-warehouse", icon: MdWarehouse },
    ],
  },
  {
    title: "Sales & Delivery",
    icon: MdReceipt,
    type: "group",
    children: [
      { title: "Sales Invoice", path: "/sales/invoice", icon: MdReceipt },
      { title: "Customer Dispatch", path: "/sales/dispatch", icon: MdLocalShipping },
      { title: "Delivery Proof", path: "/sales/delivery-proof", icon: MdVerified },
      { title: "Returns & Claims", path: "/sales/returns", icon: MdAssignment },
    ],
  },
  {
    title: "Reports",
    icon: MdBarChart,
    type: "group",
    children: [
      { title: "Customer Reports", path: "/reports/customers", icon: MdAssessment },
      { title: "Purchase Reports", path: "/reports/purchase", icon: MdShoppingCart },
      { title: "Production Reports", path: "/reports/production", icon: MdFactory },
      { title: "Stock Reports", path: "/reports/stock", icon: MdInventory },
      { title: "Payment Reports", path: "/reports/payments", icon: MdPayments },
    ],
  },
  {
    title: "Settings",
    icon: MdSettings,
    path: "/settings",
    type: "link",
  },
];

const Sidebar = () => {
  const location = useLocation();

  const [openGroup, setOpenGroup] = useState(() => {
    const activeGroup = menuGroups.find(
      (group) =>
        group.children?.some(
          (child) => child.path === location.pathname
        )
    );

    return activeGroup?.title || "";
  });

  const [collapsed, setCollapsed] = useState(false);

  const toggleGroup = (title) => {
    setOpenGroup((prev) => (prev === title ? "" : title));
  };

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg mx-2 text-sm font-medium transition-all duration-200
    ${
      isActive
        ? "bg-teal-500 text-white shadow-md shadow-teal-900/30"
        : "text-slate-200 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <aside
      className={`${
        collapsed ? "w-[76px]" : "w-[255px]"
      } h-screen bg-[#102944] text-white flex flex-col shrink-0 transition-all duration-300`}
    >
      {/* SIDEBAR BRAND */}

      <div className="h-[85px] px-4 flex items-center justify-between border-b border-white/10 shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-500 flex items-center justify-center text-2xl font-bold">
              R
            </div>

            <div>
              <h2 className="text-lg font-extrabold tracking-wide">
                RUDRA
              </h2>
              <p className="text-xs font-semibold tracking-widest text-teal-300">
                ENTERPRISE
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? <MdMenu size={23} /> : <MdClose size={21} />}
        </button>
      </div>

      {/* MENU LIST */}

      <nav className="flex-1 overflow-y-auto py-4 space-y-1">
        {!collapsed && (
          <p className="px-5 pb-3 text-[10px] font-bold tracking-[2px] text-slate-400 uppercase">
            Main Navigation
          </p>
        )}

        {menuGroups.map((group) => {
          const Icon = group.icon;

          const isOpen = openGroup === group.title;

          const hasActiveChild = group.children?.some(
            (child) => child.path === location.pathname
          );

          if (group.type === "link") {
            return (
              <NavLink
                key={group.title}
                to={group.path}
                className={linkStyle}
                title={collapsed ? group.title : ""}
              >
                <Icon size={21} className="shrink-0" />

                {!collapsed && (
                  <span className="flex-1">{group.title}</span>
                )}
              </NavLink>
            );
          }

          return (
            <div key={group.title}>
              <button
                onClick={() => toggleGroup(group.title)}
                title={collapsed ? group.title : ""}
                className={`w-[calc(100%-16px)] mx-2 flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    isOpen || hasActiveChild
                      ? "bg-white/10 text-teal-300"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
              >
                <Icon size={21} className="shrink-0" />

                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">
                      {group.title}
                    </span>

                    {isOpen ? (
                      <MdKeyboardArrowDown size={21} />
                    ) : (
                      <MdChevronRight size={21} />
                    )}
                  </>
                )}
              </button>

              {/* SUBMENU */}

              {!collapsed && isOpen && (
                <div className="mt-1 mb-2 ml-6 pl-3 border-l border-slate-500/40 space-y-1">
                  {group.children.map((child) => {
                    const ChildIcon = child.icon;

                    return (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-3 py-2.5 rounded-md text-[12px] transition-all duration-200
                          ${
                            isActive
                              ? "bg-teal-500 text-white font-semibold"
                              : "text-slate-300 hover:bg-white/10 hover:text-white"
                          }`
                        }
                      >
                        <ChildIcon size={17} />

                        <span>{child.title}</span>
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* SIDEBAR FOOTER */}

      {!collapsed && (
        <div className="p-4 border-t border-white/10 shrink-0">
          <div className="bg-white/5 rounded-lg p-3">
            <p className="text-xs font-semibold text-teal-300">
              RUDRA ERP
            </p>

            <p className="text-[10px] text-slate-400 mt-1">
              Import & Delivery Management
            </p>

            <p className="text-[10px] text-slate-500 mt-2">
              Version 1.0.0
            </p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;