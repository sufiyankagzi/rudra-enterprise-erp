import Header from "./components/common/Header";
import Sidebar from "./components/common/Sidebar";

function App() {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-100">

      {/* HEADER */}
      <Header />

      {/* SIDEBAR */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {/* TEMPORARY CONTENT */}
        <main className="flex-1 overflow-y-auto p-6">
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome to RUDRA ENTERPRISE ERP
          </h1>
        </main>
      </div>

    </div>
  );
}

export default App;