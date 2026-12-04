import { useState, useEffect } from "react";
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

const menuItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: MdDashboard,
  },
  {
    title: "Customer & Enquiry",
    path: "/entries/enquiry",
    icon: MdSupportAgent,
  },
  {
    title: "Masters",
    icon: MdLayers,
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
    children: [
      { title: "Sample Approval", path: "/entries/samples", icon: MdCheckCircle },
      { title: "Purchase Orders", path: "/entries/purchase-orders", icon: MdShoppingCart },
      { title: "Agreements", path: "/entries/agreements", icon: MdDescription },
      { title: "Payments", path: "/entries/payments", icon: MdPayments },
    ],
  },
  {
    title: "Operations",
    icon: MdFactory,
    children: [
      { title: "Production Tracking", path: "/operations/production", icon: MdFactory },
      { title: "Packing & Carton Proof", path: "/operations/packing", icon: MdInventory },
      { title: "Quality Inspection", path: "/operations/quality", icon: MdVerified },
      { title: "China Warehouse", path: "/operations/china-warehouse", icon: MdWarehouse },
      { title: "Freight & Container", path: "/operations/shipping", icon: MdLocalShipping },
      { title: "Import & Customs", path: "/operations/customs", icon: MdAccountBalance },
      { title: "India Warehouse", path: "/operations/india-warehouse", icon: MdWarehouse },
    ],
  },
  {
    title: "Sales & Delivery",
    icon: MdReceipt,
    children: [
      { title: "Sales Invoice", path: "/sales/invoice", icon: MdReceipt },
      { title: "Customer Dispatch", path: "/sales/dispatch", icon: MdLocalShipping },
      { title: "Delivery Proof", path: "/sales/delivery-proof", icon: MdCheckCircle },
      { title: "Returns & Claims", path: "/sales/returns", icon: MdAssignment },
    ],
  },
  {
    title: "Reports",
    icon: MdAssessment,
    children: [
      { title: "Customer Reports", path: "/reports/customers", icon: MdPeople },
      { title: "Purchase Reports", path: "/reports/purchase", icon: MdShoppingCart },
      { title: "Production Reports", path: "/reports/production", icon: MdFactory },
      { title: "Stock Reports", path: "/reports/stock", icon: MdInventory },
      { title: "Payment Reports", path: "/reports/payments", icon: MdPayments },
    ],
  },
  {
    title: "Settings",
    path: "/settings",
    icon: MdSettings,
  },
];

const Sidebar = ({ collapsed = false }) => {
  const location = useLocation();
  const [openGroup, setOpenGroup] = useState("");

  useEffect(() => {
    const activeGroup = menuItems.find((item) =>
      item.children?.some((child) => child.path === location.pathname)
    );

    setOpenGroup(activeGroup?.title || "");
  }, [location.pathname]);

  const toggleGroup = (title) => {
    if (collapsed) return;

    setOpenGroup((prev) => (prev === title ? "" : title));
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${isActive
      ? "bg-[#F1E7E3] text-[#783B35] shadow-sm"
      : "text-[#F0E5E1] hover:bg-white/10 hover:text-white"
    }`;

  return (
    <aside
      className={`h-screen flex flex-col shrink-0 overflow-hidden bg-[#48201d] border-r border-[#8A514A] transition-all duration-300 ${collapsed ? "w-[78px]" : "w-[260px]"
        }`}
    >
      {/* Brand Section */}
     <div className="h-20 flex items-center justify-center px-3 shrink-0 border-b border-white/15">

  <div className="w-full p-2 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center">

    <span
      className="text-[#F0E5E1] text-2xl whitespace-nowrap"
      style={{ fontFamily: "'Bellefair', sans-serif" }}
    >
      {collapsed ? "ERP" : "RUDRA ERP"}
    </span>

    {!collapsed && (
      <span
        className="mt-1 text-[11px] font-body text-white tracking-[1.2px] uppercase text-center whitespace-nowrap"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        ENTERPRISE MANAGEMENT
      </span>
    )}

  </div>

</div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        {!collapsed && (
          <p className="text-[10px] font-semibold uppercase tracking-[1.8px] text-[#D7BDB7] px-3 mb-4">
            Main Menu
          </p>
        )}

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isGroup = Boolean(item.children);
          const isOpen = openGroup === item.title;

          const isChildActive = item.children?.some(
            (child) => child.path === location.pathname
          );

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

          return (
            <div key={item.title}>
              <button
                onClick={() => toggleGroup(item.title)}
                title={collapsed ? item.title : ""}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${isChildActive
                    ? "bg-white/10 text-white"
                    : "text-[#F0E5E1] hover:bg-white/10 hover:text-white"
                  }`}
              >
                <Icon className="text-[19px] shrink-0" />

                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.title}</span>
                    <MdExpandMore
                      className={`text-lg transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                        }`}
                    />
                  </>
                )}
              </button>

              {!collapsed && isOpen && (
                <div className="ml-[21px] mt-1 mb-2 pl-4 border-l border-white/20 space-y-1">
                  {item.children.map((child) => {
                    const ChildIcon = child.icon;

                    return (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 px-3 py-2 rounded-md text-[12px] transition-all duration-200 ${isActive
                            ? "bg-[#F1E7E3] text-[#783B35] font-semibold shadow-sm"
                            : "text-[#E0CCC7] hover:text-white hover:bg-white/10"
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

      {/* Footer */}
      <div className="p-3 border-t border-white/15 shrink-0">
        <div
          className={`flex items-center ${collapsed ? "justify-center" : "gap-3 px-2"
            } py-2`}
        >
          <span className="w-2 h-2 rounded-full bg-[#A9C2A8] shrink-0"></span>

          {!collapsed && (
            <div>
              <p className="text-[11px] text-[#F0E5E1] font-medium">
                System Online
              </p>
              <p className="text-[10px] text-[#D7BDB7]">
                Rudra ERP v1.0
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;