
import { useState, useEffect, useMemo } from "react";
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
  MdExpandMore,
  MdFactory,
  MdPayments,
  MdAssessment,
  MdAssignment,
  MdWarehouse,
  MdVerified,
  MdAccountBalance,
  MdSupportAgent,
} from "react-icons/md";

import { useAuth } from "../../context/useAuth";

// ==========================================
// MENU CONFIGURATION
// ==========================================

const menuItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: MdDashboard,
    allowedRoles: ["admin", "manager", "staff"],
  },
  {
    title: "Customer & Enquiry",
    path: "/entries/enquiry",
    icon: MdSupportAgent,
    allowedRoles: ["admin", "manager", "staff"],
  },
  {
    title: "Masters",
    icon: MdLayers,
    allowedRoles: ["admin", "manager"],
    children: [
      {
        title: "User Master",
        path: "/masters/users",
        icon: MdPeople,
        allowedRoles: ["admin"],
      },
      {
        title: "Item Master",
        path: "/masters/products",
        icon: MdInventory,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Supplier Master",
        path: "/masters/suppliers",
        icon: MdBusiness,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Customer Master",
        path: "/masters/customers",
        icon: MdFactory,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Factory Master",
        path: "/masters/factories",
        icon: MdFactory,
        allowedRoles: ["admin", "manager"],
      },
    ],
  },
  {
    title: "Entries",
    icon: MdAssignment,
    allowedRoles: ["admin", "manager"],
    children: [
      {
        title: "Sample Approval",
        path: "/entries/samples",
        icon: MdCheckCircle,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Purchase Orders",
        path: "/entries/purchase-orders",
        icon: MdShoppingCart,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Agreements",
        path: "/entries/agreements",
        icon: MdDescription,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Payments",
        path: "/entries/payments",
        icon: MdPayments,
        allowedRoles: ["admin"],
      },
    ],
  },
  {
    title: "Operations",
    icon: MdFactory,
    allowedRoles: ["admin", "manager", "staff"],
    children: [
      {
        title: "Production Tracking",
        path: "/operations/production",
        icon: MdFactory,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "Packing & Carton Proof",
        path: "/operations/packing",
        icon: MdInventory,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "Quality Inspection",
        path: "/operations/quality",
        icon: MdVerified,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "China Warehouse",
        path: "/operations/china-warehouse",
        icon: MdWarehouse,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "Freight & Container",
        path: "/operations/shipping",
        icon: MdLocalShipping,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Import & Customs",
        path: "/operations/customs",
        icon: MdAccountBalance,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "India Warehouse",
        path: "/operations/india-warehouse",
        icon: MdWarehouse,
        allowedRoles: ["admin", "manager", "staff"],
      },
    ],
  },
  {
    title: "Sales & Delivery",
    icon: MdReceipt,
    allowedRoles: ["admin", "manager"],
    children: [
      {
        title: "Sales Invoice",
        path: "/sales/invoice",
        icon: MdReceipt,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Customer Dispatch",
        path: "/sales/dispatch",
        icon: MdLocalShipping,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "Delivery Proof",
        path: "/sales/delivery-proof",
        icon: MdCheckCircle,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "Returns & Claims",
        path: "/sales/returns",
        icon: MdAssignment,
        allowedRoles: ["admin", "manager"],
      },
    ],
  },
  {
    title: "Reports",
    icon: MdAssessment,
    allowedRoles: ["admin", "manager", "staff"],
    children: [
      {
        title: "Customer Reports",
        path: "/reports/customers",
        icon: MdPeople,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Purchase Reports",
        path: "/reports/purchase",
        icon: MdShoppingCart,
        allowedRoles: ["admin", "manager"],
      },
      {
        title: "Production Reports",
        path: "/reports/production",
        icon: MdFactory,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "Stock Reports",
        path: "/reports/stock",
        icon: MdInventory,
        allowedRoles: ["admin", "manager", "staff"],
      },
      {
        title: "Payment Reports",
        path: "/reports/payments",
        icon: MdPayments,
        allowedRoles: ["admin", "manager"],
      },
    ],
  },
  {
    title: "Settings",
    path: "/settings",
    icon: MdSettings,
    allowedRoles: ["admin"],
  },
];

// ==========================================
// SIDEBAR COMPONENT
// ==========================================

const Sidebar = ({ collapsed = false }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const [openGroup, setOpenGroup] = useState("");

  const userRole = user?.role?.toLowerCase();

  // ==========================================
  // FILTER MENU ACCORDING TO ROLE
  // ==========================================

  const filteredMenuItems = useMemo(() => {
    return menuItems
      .map((item) => {
        if (!item.allowedRoles?.includes(userRole)) {
          return null;
        }

        if (item.children) {
          const filteredChildren = item.children.filter((child) =>
            child.allowedRoles?.includes(userRole)
          );

          if (filteredChildren.length === 0) {
            return null;
          }

          return {
            ...item,
            children: filteredChildren,
          };
        }

        return item;
      })
      .filter(Boolean);
  }, [userRole]);

  // ==========================================
  // AUTO OPEN ACTIVE GROUP
  // ==========================================

  useEffect(() => {
    const activeGroup = filteredMenuItems.find((item) =>
      item.children?.some(
        (child) => child.path === location.pathname
      )
    );

    setOpenGroup(activeGroup?.title || "");
  }, [location.pathname, filteredMenuItems]);

  // ==========================================
  // TOGGLE GROUP
  // ==========================================

  const toggleGroup = (title) => {
    if (collapsed) return;

    setOpenGroup((prev) =>
      prev === title ? "" : title
    );
  };

  // ==========================================
  // LINK STYLE
  // ==========================================

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${
      isActive
        ? "bg-[#C49A52] text-[#17283F] shadow-md font-semibold"
        : "text-[#DCE4EE] hover:bg-white/10 hover:text-white"
    }`;

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    logout();
  };

  return (
    <aside
      className={`h-screen flex flex-col shrink-0 overflow-hidden
      bg-[#17283F] border-r border-[#263B55]
      transition-all duration-300 ${
        collapsed ? "w-[78px]" : "w-[260px]"
      }`}
    >
      {/* BRAND */}

      <div className="h-20 flex items-center justify-center px-3 shrink-0 border-b border-white/10">
        <div className="w-full p-2 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center">

          <span
            className="text-[#FFFFFF] text-2xl whitespace-nowrap"
            style={{ fontFamily: "'Bellefair', sans-serif" }}
          >
            {collapsed ? "ERP" : "RUDRA ERP"}
          </span>

          {!collapsed && (
            <span
              className="mt-1 text-[11px] text-[#D6B36A] tracking-[1.2px] uppercase text-center whitespace-nowrap"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              ENTERPRISE MANAGEMENT
            </span>
          )}
        </div>
      </div>

      {/* NAVIGATION */}

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1
        scrollbar-thin scrollbar-thumb-white/10">

        {!collapsed && (
          <p className="text-[10px] font-semibold uppercase tracking-[1.8px] text-[#8F9EAF] px-3 mb-4">
            Main Menu
          </p>
        )}

        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isGroup = Boolean(item.children);
          const isOpen = openGroup === item.title;

          const isChildActive = item.children?.some(
            (child) => child.path === location.pathname
          );

          // SIMPLE LINK

          if (!isGroup) {
            return (
              <NavLink
                key={item.title}
                to={item.path}
                title={collapsed ? item.title : ""}
                className={linkClass}
              >
                <Icon className="text-[19px] shrink-0" />

                {!collapsed && <span>{item.title}</span>}
              </NavLink>
            );
          }

          // GROUP MENU

          return (
            <div key={item.title}>
              <button
                type="button"
                onClick={() => toggleGroup(item.title)}
                title={collapsed ? item.title : ""}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                  isChildActive
                    ? "bg-white/10 text-[#D6B36A]"
                    : "text-[#DCE4EE] hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="text-[19px] shrink-0" />

                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">
                      {item.title}
                    </span>

                    <MdExpandMore
                      className={`text-lg transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#D6B36A]" : ""
                      }`}
                    />
                  </>
                )}
              </button>

              {/* CHILDREN */}

              {!collapsed && isOpen && (
                <div className="ml-[21px] mt-1 mb-2 pl-4 border-l border-[#52647A] space-y-1">

                  {item.children.map((child) => {
                    const ChildIcon = child.icon;

                    return (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 px-3 py-2 rounded-md text-[12px] transition-all duration-200 ${
                            isActive
                              ? "bg-[#C49A52] text-[#17283F] font-semibold shadow-sm"
                              : "text-[#AEBBCB] hover:text-white hover:bg-white/10"
                          }`
                        }
                      >
                        <ChildIcon className="text-[15px] shrink-0" />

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

      {/* LOGOUT */}

      <div className="p-3 border-t border-white/10 shrink-0">
        <button
          type="button"
          onClick={handleLogout}
          title={collapsed ? "Logout" : ""}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[12px] text-[#DCE4EE] hover:bg-red-500/15 hover:text-red-300 transition"
        >
          <MdSettings className="text-lg" />

          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
