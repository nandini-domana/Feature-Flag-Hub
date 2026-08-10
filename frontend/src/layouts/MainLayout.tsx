import { Outlet,useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { signOut } from "firebase/auth";
import { auth } from "../api/firebase";
import { useEffect, useState } from "react";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { useTheme } from "../pages/ThemeContext";
import { useTranslation } from "react-i18next";
import { useEnvironment } from "../pages/EnvironmentContext";

export default function MainLayout() {

const navigate = useNavigate();

const [showEnvironments, setShowEnvironments] = useState(false);

const { t } = useTranslation();

const {
  environments,
  selectedEnvironment,
  setSelectedEnvironment,
} = useEnvironment();
const [user, setUser] = useState(auth.currentUser);
const { theme, toggleTheme} = useTheme();

useEffect(() => {
  setUser(auth.currentUser);
}, []);

const handleLogout = async () => {
  try {
    await signOut(auth);
    navigate("/");
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6">

  <h1 className="font-mono text-sm text-slate-400">
    // {t("SYSTEM_ACTIVE")}
  </h1>

  <div className="flex items-center gap-5">

<div className="relative">

  <button
    onClick={() => setShowEnvironments(!showEnvironments)}
    className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800 transition"
  >
    {selectedEnvironment
      ? selectedEnvironment.name
      : t("All Environments")}

    <ChevronDown size={16} />
  </button>

  {showEnvironments && (
    <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-700 rounded-xl shadow-lg z-50">

      <button
        onClick={() => {
          setSelectedEnvironment(null);
          setShowEnvironments(false);
        }}
        className="w-full text-left px-4 py-3 hover:bg-slate-800"
      >
        🌐 {t("All Environments")}
      </button>

      {environments.map((environment) => (
        <button
          key={environment.id}
          onClick={() => {
            setSelectedEnvironment(environment);
            setShowEnvironments(false);
          }}
          className={`w-full text-left px-4 py-3 hover:bg-slate-800 ${
            selectedEnvironment?.id === environment.id
              ? "bg-green-600 text-white"
              : ""
          }`}
        >
          {environment.name}
        </button>
      ))}

    </div>
  )}

</div>

    <div className="text-right">

        <h3 className="text-white font-semibold">
  {user?.displayName || "Administrator"}
</h3>

      <p className="text-slate-400 text-xs">
        {t("Administrator")}
      </p>

    </div>

    <div className="w-11 h-11 rounded-full overflow-hidden bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">

  
    <span className="text-black font-bold">
      {user?.displayName?.charAt(0) || "A"}
    </span>

</div>

    <button
      onClick={handleLogout}
      className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl text-white text-sm font-medium transition"
    >
      {t("Logout")}
    </button>

  </div>

</header>

        <main className="flex-1 overflow-auto bg-slate-950 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}