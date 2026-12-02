import { Routes, Route, Navigate } from "react-router-dom";

import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";

function AppRoutes() {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-100">

      <Header />

      <div className="flex flex-1 overflow-hidden">

        <Sidebar />

        <main className="flex-1 overflow-y-auto p-6">

          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />

            <Route
              path="/dashboard"
              element={<h1 className="text-2xl font-bold">Dashboard</h1>}
            />

            <Route
              path="/masters/customers"
              element={<h1>Customer Master</h1>}
            />

            <Route
              path="/masters/products"
              element={<h1>Product Catalogue</h1>}
            />

            <Route
              path="/masters/suppliers"
              element={<h1>Supplier Master</h1>}
            />

            <Route
              path="/masters/factories"
              element={<h1>Factory Master</h1>}
            />

            <Route path="*" element={<h1>Page Not Found</h1>} />
          </Routes>

        </main>

      </div>

    </div>
  );
}

export default AppRoutes;