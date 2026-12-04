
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

import { useAuth } from "../context/AuthContext";

// Monthly Sales Data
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

// Statistics
const statistics = [
  {
    title: "Total Customers",
    value: "1,248",
    change: "+12.5%",
    positive: true,
    icon: MdPeople,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Total Suppliers",
    value: "384",
    change: "+8.2%",
    positive: true,
    icon: MdBusiness,
    color: "bg-teal-50 text-teal-600",
  },
  {
    title: "Total Products",
    value: "2,560",
    change: "+5.4%",
    positive: true,
    icon: MdInventory2,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Total Orders",
    value: "856",
    change: "-2.4%",
    positive: false,
    icon: MdShoppingCart,
    color: "bg-orange-50 text-orange-600",
  },
];

// Recent Orders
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
    color: "bg-teal-50 text-teal-600",
  },
  {
    icon: MdLocalShipping,
    title: "Order dispatched",
    description: "Order #ORD-0998 has been dispatched.",
    time: "1 hour ago",
    color: "bg-orange-50 text-orange-600",
  },
];

const Dashboard = () => {
  const { user } = useAuth();

  const userName =
    user?.name ||
    user?.username ||
    user?.fullName ||
    "Admin";

  return (
    <div className="space-y-6">

      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-2xl bg-[#102944] p-6 md:p-8 text-white">

        <div className="relative z-10 max-w-2xl">

          <p className="text-sm text-teal-300 font-medium mb-2">
            WELCOME BACK
          </p>

          <h1 className="text-2xl md:text-3xl font-bold mb-3">
            Hello, {userName}! 👋
          </h1>

          <p className="text-slate-300 text-sm md:text-base">
            Welcome to RUDRA Enterprise ERP.
            Manage your business operations from one place.
          </p>

        </div>

        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-teal-500/10" />
        <div className="absolute right-20 -bottom-32 h-64 w-64 rounded-full bg-teal-400/10" />

      </div>


      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow"
            >

              <div className="flex items-center justify-between mb-5">

                <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${item.color}`}>
                  <Icon size={25} />
                </div>

                <span
                  className={`text-xs font-semibold flex items-center gap-1 ${
                    item.positive
                      ? "text-emerald-600"
                      : "text-red-500"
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

              <p className="text-sm text-slate-500 font-medium">
                {item.title}
              </p>

              <h2 className="text-2xl font-bold text-[#102944] mt-1">
                {item.value}
              </h2>

            </div>
          );
        })}

      </div>


      {/* Charts & Activities */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Sales Chart */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-5">

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

            <div>
              <h2 className="text-lg font-bold text-[#102944]">
                Sales Overview
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Monthly sales performance
              </p>
            </div>

            <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-teal-500">
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>

          </div>

          <div className="h-[280px] w-full">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={salesData}>

                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0D9488" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0D9488" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E2E8F0"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748B", fontSize: 12 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Sales",
                  ]}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #E2E8F0",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#0D9488"
                  strokeWidth={3}
                  fill="url(#salesGradient)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* Recent Activities */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-lg font-bold text-[#102944]">
                Recent Activities
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Latest business updates
              </p>
            </div>

            <MdNotificationsNone
              size={23}
              className="text-slate-400"
            />

          </div>

          <div className="space-y-6">

            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="flex gap-3">

                  <div className={`h-10 w-10 shrink-0 rounded-lg flex items-center justify-center ${activity.color}`}>
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-sm font-semibold text-[#102944]">
                      {activity.title}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1">
                      {activity.description}
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                      {activity.time}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>


      {/* Recent Orders */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 border-b border-slate-200">

          <div>
            <h2 className="text-lg font-bold text-[#102944]">
              Recent Orders
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Overview of your latest orders
            </p>
          </div>

          <button className="flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700">
            View All
            <MdArrowForward size={18} />
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left min-w-[650px]">

            <thead className="bg-slate-50">

              <tr className="text-xs uppercase text-slate-500">

                <th className="px-5 py-4 font-semibold">Order ID</th>
                <th className="px-5 py-4 font-semibold">Customer</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Status</th>

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {recentOrders.map((order, index) => (

                <tr
                  key={index}
                  className="text-sm hover:bg-slate-50 transition-colors"
                >

                  <td className="px-5 py-4 font-semibold text-[#102944]">
                    {order.id}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {order.customer}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {order.date}
                  </td>

                  <td className="px-5 py-4 font-semibold text-[#102944]">
                    {order.amount}
                  </td>

                  <td className="px-5 py-4">

                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        order.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : order.status === "Pending"
                          ? "bg-orange-50 text-orange-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {order.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>


      {/* Quick Actions */}
      <div>

        <h2 className="text-lg font-bold text-[#102944] mb-4">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {[
            {
              title: "Add Customer",
              description: "Register a new customer",
              icon: MdPeople,
            },
            {
              title: "Add Product",
              description: "Add a new inventory item",
              icon: MdInventory2,
            },
            {
              title: "Create Order",
              description: "Create a new sales order",
              icon: MdShoppingCart,
            },
          ].map((action, index) => {
            const Icon = action.icon;

            return (
              <button
                key={index}
                className="flex items-center gap-4 bg-white border border-slate-200 rounded-xl p-5 text-left hover:border-teal-400 hover:shadow-md transition-all group"
              >

                <div className="h-12 w-12 shrink-0 rounded-xl bg-[#102944] text-white flex items-center justify-center group-hover:bg-teal-600 transition-colors">
                  <Icon size={23} />
                </div>

                <div className="flex-1">

                  <h3 className="font-semibold text-[#102944]">
                    {action.title}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    {action.description}
                  </p>

                </div>

                <MdAdd
                  size={22}
                  className="text-slate-400 group-hover:text-teal-600"
                />

              </button>
            );
          })}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
