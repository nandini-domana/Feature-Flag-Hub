import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Layers,
  Flag,
  Target,
  GitBranch,
  FileText,
  Activity,
  Trash2,
  Settings,
} from "lucide-react";
import { useTranslation } from "react-i18next";


export default function Sidebar() {

  const { t } = useTranslation();

  const menuItems = [
    {
      name: t("Dashboard"),
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: t("Environments"),
      path: "/environments",
      icon: Layers,
    },
    {
      name: t("Feature Flags"),
      path: "/feature-flags",
      icon: Flag,
    },
    {
      name: t("Audit Logs"),
      path: "/audit-logs",
      icon: FileText,
    },
    {
      name: t("Cleanup"),
      path: "/cleanup",
      icon: Trash2,
    },
    {
      name: t("System Status"),
      path: "/system-status",
      icon: Activity,
    },
    {
  name: t("Settings"),
  path: "/settings",
  icon: Settings,
},
  ];


  return (

    <aside className="w-64 bg-slate-900 border-r border-slate-800">

  <div className="h-14 border-b border-slate-800 flex items-center px-5">
    <div className="bg-green-400 p-1">
      <Flag className="w-5 h-5 text-white" />
    </div>

    <h1 className="ml-3 text-xl font-bold">
      {t("FLAG HUB")}
    </h1>
  </div>

  <nav className="space-y-2 p-5"></nav>


      <nav className="space-y-2">

        {menuItems.map((item)=>{

          const Icon = item.icon;

          return (

            <NavLink
              key={item.path}
              to={item.path}
              className={({isActive}) =>
  `flex items-center gap-3 px-3 py-2 rounded text-sm ${
    isActive
      ? "bg-green-600/20 text-green-400 border border-green-600"
      : "text-slate-400 hover:bg-slate-800 hover:text-green-400"
  }`
}
            >{Icon && <Icon size={18} />}


              {item.name}

            </NavLink>

          );

        })}

      </nav>


    </aside>

  );

}