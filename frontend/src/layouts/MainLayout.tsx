import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <header className="h-14 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6">
          <h1 className="font-mono text-sm text-slate-400">
            // SYSTEM_ACTIVE
          </h1>

          <button className="rounded-md border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800">
            All Environments
          </button>
        </header>

        <main className="flex-1 overflow-auto bg-slate-950 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}