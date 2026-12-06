import {
  MdPeople,
  MdBusiness,
  MdInventory2,
  MdShoppingCart,
  MdTrendingUp,
  MdTrendingDown,
  MdArrowForward,
  MdAdd,
  MdReceipt,
  MdPayments,
  MdLocalShipping,
  MdNotificationsNone,
} from "react-icons/md";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useAuth } from "../context/useAuth";

// ==========================================
// MONTHLY SALES DATA
// ==========================================

const salesData = [
  { month: "Jan", sales: 35000 },
  { month: "Feb", sales: 42000 },
  { month: "Mar", sales: 38000 },
  { month: "Apr", sales: 55000 },
  { month: "May", sales: 48000 },
  { month: "Jun", sales: 65000 },
  { month: "Jul", sales: 58000 },
  { month: "Aug", sales: 78000 },
  { month: "Sep", sales: 70000 },
  { month: "Oct", sales: 90000 },
  { month: "Nov", sales: 85000 },
  { month: "Dec", sales: 110000 },
];

// ==========================================
// STATISTICS
// ==========================================

const statistics = [
  {
    title: "Total Customers",
    value: "1,248",
    change: "+12.5%",
    positive: true,
    icon: MdPeople,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    accent: "bg-blue-500",
  },
  {
    title: "Total Suppliers",
    value: "384",
    change: "+8.2%",
    positive: true,
    icon: MdBusiness,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    accent: "bg-emerald-500",
  },
  {
    title: "Total Products",
    value: "2,560",
    change: "+5.4%",
    positive: true,
    icon: MdInventory2,
    iconBg: "bg-amber-50",
    iconColor: "text-[#B28A45]",
    accent: "bg-[#C49A52]",
  },
  {
    title: "Total Orders",
    value: "856",
    change: "-2.4%",
    positive: false,
    icon: MdShoppingCart,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    accent: "bg-rose-500",
  },
];

// ==========================================
// RECENT ORDERS
// ==========================================

const recentOrders = [
  {
    id: "#ORD-1001",
    customer: "Rahul Enterprises",
    date: "03 Dec 2026",
    amount: "₹45,000",
    status: "Completed",
  },
  {
    id: "#ORD-1002",
    customer: "Shree Traders",
    date: "02 Dec 2026",
    amount: "₹28,500",
    status: "Pending",
  },
  {
    id: "#ORD-1003",
    customer: "Apex Industries",
    date: "02 Dec 2026",
    amount: "₹72,000",
    status: "Processing",
  },
  {
    id: "#ORD-1004",
    customer: "Global Enterprises",
    date: "01 Dec 2026",
    amount: "₹18,500",
    status: "Completed",
  },
];

// ==========================================
// RECENT ACTIVITIES
// ==========================================

const activities = [
  {
    icon: MdReceipt,
    title: "New order received",
    description: "Order #ORD-1004 has been created.",
    time: "10 minutes ago",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: MdPayments,
    title: "Payment received",
    description: "Payment of ₹25,000 received.",
    time: "35 minutes ago",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: MdLocalShipping,
    title: "Order dispatched",
    description: "Order #ORD-0998 has been dispatched.",
    time: "1 hour ago",
    color: "bg-amber-50 text-[#B28A45]",
  },
];

// ==========================================
// QUICK ACTIONS
// ==========================================

const quickActions = [
  {
    title: "Add Customer",
    description: "Register a new customer",
    icon: MdPeople,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Add Product",
    description: "Add a new inventory item",
    icon: MdInventory2,
    color: "bg-amber-50 text-[#B28A45]",
  },
  {
    title: "Create Order",
    description: "Create a new sales order",
    icon: MdShoppingCart,
    color: "bg-emerald-50 text-emerald-600",
  },
];

// ==========================================
// DASHBOARD COMPONENT
// ==========================================

const Dashboard = () => {
  const { user } = useAuth();

  const userName =
    user?.name ||
    user?.username ||
    user?.fullName ||
    "Admin";

  return (
    <div className="min-h-full space-y-6">

      {/* ==================================
          WELCOME SECTION
      ================================== */}

      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#17283F] via-[#203650] to-[#29425D] p-6 md:p-8 shadow-lg">

        {/* Decorative Elements */}

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />

        <div className="absolute right-24 -bottom-32 h-64 w-64 rounded-full bg-[#C49A52]/10 blur-2xl" />

        <div className="absolute right-0 bottom-0 h-1 w-full bg-gradient-to-r from-transparent via-[#C49A52] to-transparent" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3 py-1.5 mb-4">

              <span className="h-2 w-2 rounded-full bg-[#D6B36A]" />

              <span className="text-[10px] font-semibold tracking-[2px] text-[#E7C989] uppercase">
                Welcome Back
              </span>

            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Hello, {userName}! 👋
            </h1>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              Welcome to RUDRA Enterprise ERP.
              Manage your business operations from one place.
            </p>

          </div>

          <div className="hidden md:flex items-center justify-center h-24 w-24 rounded-2xl bg-white/[0.07] border border-white/10">

            <MdBusiness className="text-[#D6B36A] text-5xl" />

          </div>

        </div>

      </section>


      {/* ==================================
          STATISTICS CARDS
      ================================== */}

      <section>

        <div className="flex items-center justify-between mb-4">

          <div>
            <h2 className="text-lg font-bold text-[#17283F]">
              Business Overview
            </h2>

            <p className="text-xs text-[#8490A0] mt-1">
              Summary of your business performance
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          {statistics.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                key={index}
                className="relative overflow-hidden bg-white rounded-xl border border-[#DFE6EE] p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >

                <div className={`absolute top-0 left-0 h-1 w-full ${item.accent}`} />

                <div className="flex items-center justify-between mb-5">

                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${item.iconBg}`}>
                    <Icon size={25} className={item.iconColor} />
                  </div>

                  <span
                    className={`text-xs font-semibold flex items-center gap-1 rounded-full px-2.5 py-1 ${
                      item.positive
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-rose-50 text-rose-600"
                    }`}
                  >

                    {item.positive ? (
                      <MdTrendingUp size={16} />
                    ) : (
                      <MdTrendingDown size={16} />
                    )}

                    {item.change}

                  </span>

                </div>

                <p className="text-sm text-[#8490A0] font-medium">
                  {item.title}
                </p>

                <h2 className="text-2xl font-bold text-[#17283F] mt-1">
                  {item.value}
                </h2>

              </div>
            );
          })}

        </div>

      </section>


      {/* ==================================
          CHART & ACTIVITIES
      ================================== */}

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* SALES CHART */}

        <div className="xl:col-span-2 bg-white rounded-xl border border-[#DFE6EE] p-5 shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

            <div>

              <h2 className="text-lg font-bold text-[#17283F]">
                Sales Overview
              </h2>

              <p className="text-sm text-[#8490A0] mt-1">
                Monthly sales performance
              </p>

            </div>

            <select
              className="bg-[#F4F6F9] border border-[#DCE3EB] rounded-lg px-3 py-2 text-sm text-[#17283F] font-medium outline-none focus:border-[#C49A52] focus:ring-2 focus:ring-[#C49A52]/10 cursor-pointer"
            >
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>

          </div>

          <div className="h-[280px] w-full">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart
                data={salesData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >

                <defs>

                  <linearGradient
                    id="salesGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#C49A52"
                      stopOpacity={0.30}
                    />

                    <stop
                      offset="95%"
                      stopColor="#C49A52"
                      stopOpacity={0}
                    />

                  </linearGradient>

                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9EEF4"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8490A0", fontSize: 12 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8490A0", fontSize: 12 }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Sales",
                  ]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #DFE6EE",
                    boxShadow: "0 8px 25px rgba(23,40,63,0.10)",
                    padding: "10px 14px",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#B28A45"
                  strokeWidth={3}
                  fill="url(#salesGradient)"
                  activeDot={{
                    r: 6,
                    fill: "#17283F",
                    stroke: "#C49A52",
                    strokeWidth: 3,
                  }}
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* RECENT ACTIVITIES */}

        <div className="bg-white rounded-xl border border-[#DFE6EE] p-5 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-lg font-bold text-[#17283F]">
                Recent Activities
              </h2>

              <p className="text-sm text-[#8490A0] mt-1">
                Latest business updates
              </p>

            </div>

            <div className="h-10 w-10 rounded-xl bg-[#F4F6F9] flex items-center justify-center">

              <MdNotificationsNone
                size={23}
                className="text-[#B28A45]"
              />

            </div>

          </div>

          <div className="space-y-6">

            {activities.map((activity, index) => {

              const Icon = activity.icon;

              return (
                <div key={index} className="flex gap-3">

                  <div className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center ${activity.color}`}>
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-sm font-semibold text-[#17283F]">
                      {activity.title}
                    </h3>

                    <p className="text-xs text-[#8490A0] mt-1 leading-relaxed">
                      {activity.description}
                    </p>

                    <p className="text-[11px] text-[#A0AAB7] mt-2">
                      {activity.time}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ==================================
          RECENT ORDERS
      ================================== */}

      <section className="bg-white rounded-xl border border-[#DFE6EE] shadow-sm overflow-hidden">

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 border-b border-[#E9EEF4]">

          <div>

            <h2 className="text-lg font-bold text-[#17283F]">
              Recent Orders
            </h2>

            <p className="text-sm text-[#8490A0] mt-1">
              Overview of your latest orders
            </p>

          </div>

          <button
            type="button"
            className="flex items-center gap-2 text-sm font-semibold text-[#B28A45] hover:text-[#17283F] transition-colors"
          >
            View All
            <MdArrowForward size={18} />
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left min-w-[650px]">

            <thead className="bg-[#F4F6F9]">

              <tr className="text-[11px] uppercase tracking-wider text-[#8490A0]">

                <th className="px-5 py-4 font-semibold">
                  Order ID
                </th>

                <th className="px-5 py-4 font-semibold">
                  Customer
                </th>

                <th className="px-5 py-4 font-semibold">
                  Date
                </th>

                <th className="px-5 py-4 font-semibold">
                  Amount
                </th>

                <th className="px-5 py-4 font-semibold">
                  Status
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-[#EEF1F5]">

              {recentOrders.map((order, index) => (

                <tr
                  key={index}
                  className="text-sm hover:bg-[#F8FAFC] transition-colors"
                >

                  <td className="px-5 py-4 font-semibold text-[#B28A45]">
                    {order.id}
                  </td>

                  <td className="px-5 py-4 font-medium text-[#17283F]">
                    {order.customer}
                  </td>

                  <td className="px-5 py-4 text-[#8490A0]">
                    {order.date}
                  </td>

                  <td className="px-5 py-4 font-semibold text-[#17283F]">
                    {order.amount}
                  </td>

                  <td className="px-5 py-4">

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                        order.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : order.status === "Pending"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >

                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          order.status === "Completed"
                            ? "bg-emerald-500"
                            : order.status === "Pending"
                            ? "bg-amber-500"
                            : "bg-blue-500"
                        }`}
                      />

                      {order.status}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>


      {/* ==================================
          QUICK ACTIONS
      ================================== */}

      <section>

        <div className="mb-4">

          <h2 className="text-lg font-bold text-[#17283F]">
            Quick Actions
          </h2>

          <p className="text-xs text-[#8490A0] mt-1">
            Frequently used business operations
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {quickActions.map((action, index) => {

            const Icon = action.icon;

            return (
              <button
                key={index}
                type="button"
                className="flex items-center gap-4 bg-white border border-[#DFE6EE] rounded-xl p-5 text-left hover:border-[#C49A52] hover:shadow-md transition-all duration-300 group"
              >

                <div className={`h-12 w-12 shrink-0 rounded-xl flex items-center justify-center ${action.color} group-hover:scale-105 transition-transform`}>
                  <Icon size={23} />
                </div>

                <div className="flex-1">

                  <h3 className="font-semibold text-[#17283F] text-sm">
                    {action.title}
                  </h3>

                  <p className="text-xs text-[#8490A0] mt-1">
                    {action.description}
                  </p>

                </div>

                <MdAdd
                  size={22}
                  className="text-[#A0AAB7] group-hover:text-[#B28A45] transition-colors"
                />

              </button>
            );
          })}

        </div>

      </section>

    </div>
  );
};

export default Dashboard;