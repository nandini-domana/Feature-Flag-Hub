import {
  Activity,
  CheckCircle2,
  Flag,
  Layers,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { useEffect, useState } from "react";
import { getFeatureFlags } from "../api/featureFlag";
import { getAuditLogs } from "../api/auditLogs";
import { getTargetingRules } from "../api/targeting";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
function AnimatedNumber({ value }: { value: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = parseInt(value) || 0;

    let current = 0;

    const interval = setInterval(() => {
      current += Math.ceil(target / 15);

      if (current >= target) {
        current = target;
        clearInterval(interval);
      }

      setDisplay(current);
    }, 40);

    return () => clearInterval(interval);
  }, [value]);

  return <>{display}</>;
}


export default function Dashboard() {

  const navigate = useNavigate();
  const { t } = useTranslation();

const[auditLogs, setAuditLogs] = useState<any[]>([]);
const [totalFlags, setTotalFlags] = useState(0);
const [enabledFlags, setEnabledFlags] = useState(0);
const [totalRules, setTotalRules] = useState(0);
const [activeBox, setActiveBox] = useState("");

const flagStatusData = [
  {
    name: t("Enabled"),
    value: enabledFlags,
  },
  {
    name: t("Disabled"),
    value: Math.max(totalFlags - enabledFlags, 0),
  },
];

const totalFlagsData = [
  {
    name: t("Total Flags"),
    value: totalFlags,
  },
];

const COLORS = ["#22c55e", "#ef4444"];

const [stats, setStats] = useState([
  {
    title: t("Total Flags"),
    value: "0",
    description: t("Active feature toggles"),
    icon: Flag,
  },
  {
    title: t("Enabled Flags"),
    value: "0",
    description: t("Currently returning true"),
    icon: CheckCircle2,
  },
  {
    title: t("Active Rules"),
    value: "0",
    description: t("Complex targeting conditions"),
    icon: Layers,
  },
  {
    title: t("Recent Changes"),
    value: "0",
    description: t("Audit log entries"),
    icon: Activity,
  },
]);

async function loadDashboard() {
  try {
    const flags = await getFeatureFlags();
    setTotalFlags(flags.length);
    setEnabledFlags(
  flags.filter((flag: any) => flag.enabled).length
);
    const logs = await getAuditLogs();

    let rulesCount = 0;

for (const flag of flags) {
  try {
    const rules = await getTargetingRules(flag.id);
    rulesCount += rules.length;
  } catch {}
}

setTotalRules(rulesCount);
    setAuditLogs(logs);

    setStats([
      {
        title: t("Total Flags"),
        value: String(flags.length),
        description: t("Active feature toggles"),
        icon: Flag,
      },
      {
        title: t("Enabled Flags"),
        value: String(flags.filter((f:any) => f.enabled).length),
        description: t("Currently returning true"),
        icon: CheckCircle2,
      },
      {
        title: t("Active Rules"),
        value: String(rulesCount),
        description: t("Complex targeting conditions"),
        icon: Layers,
      },
      {
  title: t("Recent Changes"),
  value: logs.length > 99 ? "99+" : String(logs.length),
  description: t("Audit log entries"),
  icon: Activity,
},
]);

  }catch(error){
    console.log(error);
  }
}

useEffect(() => {
  loadDashboard();

  const interval = setInterval(() => {
    loadDashboard();
  }, 5000);

  return () => clearInterval(interval);
}, []);



  return (
    <div className="space-y-8">

<div className="banner-glow bg-gradient-to-r from-emerald-600 to-green-500 rounded-2xl p-5 mb-6 shadow-lg transition-all duration-300"> 
<div className="flex justify-between items-center flex-wrap gap-4">

<div>

<h1 className="text-4xl font-extrabold tracking-tight text-white">
{t("Feature Flags")}
</h1>

<p className="text-green-100 mt-1">
{t("Enterprise Feature Management Dashboard")}
</p>

</div>

<div className="flex gap-4">

<div className="bg-white/20 rounded-xl px-4 py-2 text-center">
<p className="text-xs text-green-100">{t("Flags")}</p>
<h2 className="text-xl font-bold text-white">
{totalFlags}
</h2>
</div>

<div className="bg-white/20 rounded-xl px-4 py-2 text-center">
<p className="text-xs text-green-100">{t("Enabled")}</p>
<h2 className="text-xl font-bold text-white">
{enabledFlags}
</h2>
</div>

<div className="bg-white/20 rounded-xl px-4 py-2 text-center">
<p className="text-xs text-green-100">{t("Logs")}</p>
<h2 className="text-xl font-bold text-white">
{auditLogs.length}
</h2>
</div>

</div>

</div>

</div>



<div className="mb-6 flex justify-between items-center">
  <div>
    <h2 className="text-2xl font-bold text-white">
      {t("Welcome back, Admin 👋")}
    </h2>

    <p className="text-slate-400 mt-2">
      {t("Here's what's happening in your Feature Flag platform today.")}
    </p>
  </div>

  <div className="text-right">
    <p className="text-slate-500 text-sm">
      {t("Today's Date")}
    </p>

    <h3 className="text-emerald-400 font-bold">
      {new Date().toLocaleDateString()}
    </h3>
  </div>

</div>

      <div>
        <h1 className="text-4xl font-black tracking-tight">
  {t("systemOverview")}
</h1>

        <p className="text-slate-400 mt-2 text-lg">
          {t("Viewing metrics across all environments")}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Card
  key={item.title}
className="fade-up group relative overflow-hidden bg-slate-900/90 border border-slate-800 rounded-2xl hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
  style={{
    animationDelay: `${stats.indexOf(item) * 0.15}s`,
  }}
>

  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-emerald-500/10 to-transparent"></div>
              <CardHeader className="relative flex flex-row justify-between items-center">

<div>

<CardTitle className="text-slate-400 text-sm">
{item.title}
</CardTitle>

<p className="text-xs text-slate-500 mt-1">
{item.description}
</p>

</div>

<div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center group-hover:scale-110 transition">

<Icon
className={`h-6 w-6 ${
item.title === t("Total Flags")
? "text-blue-400"
: item.title === t("Enabled Flags")
? "text-green-400"
: item.title === t("Active Rules")
? "text-yellow-400"
: "text-red-400"
}`}
/>

</div>

</CardHeader>

<CardContent>

  <h2 className="text-3xl font-bold text-white mb-3">
  <AnimatedNumber value={item.value} />
</h2>

  {item.title === t("Active Rules") ? (

  <div className="mt-4">
    <div className="h-2 bg-slate-700 rounded-full">
      <div
  className="h-2 rounded-full bg-blue-500 transition-all duration-1000"
  style={{
    width: `${
      totalFlags === 0
        ? 0
        : Math.min(
            (totalRules / Math.max(totalFlags, 1)) * 100,
            100
          )
    }%`,
  }}
/>
    </div>
  </div>

) : item.title === t("Recent Changes") ? (

  <div className="mt-4 space-y-2 text-xs text-slate-400">
    <p>🟢 {t("CREATE")}</p>
    <p>🟡 {t("UPDATE")}</p>
    <p>🔴 {t("DELETE")}</p>
  </div>

) : (

  <ResponsiveContainer width="100%" height={120}>
  <PieChart>
    <Pie
      data={
        item.title === t("Total Flags")
          ? totalFlagsData
          : flagStatusData
      }
      innerRadius={28}
      outerRadius={45}
      dataKey="value"
      isAnimationActive={true}
  animationDuration={1200}
  animationEasing="ease-out"
    >

      {(item.title === t("Total Flags")
        ? totalFlagsData
        : flagStatusData
      ).map((_, index) => (
        <Cell
          key={index}
          fill={
            item.title === t("Total Flags")
              ? "#22c55e"
              : COLORS[index]
          }
        />
      ))}

    </Pie>

    <Tooltip />
  </PieChart>
</ResponsiveContainer>

)}

</CardContent>


            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">

<Card
  onClick={() => {
    setActiveBox("flags");
    setTimeout(() => setActiveBox(""), 800);
  }}
  className={`bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg
    hover:border-emerald-500 hover:shadow-emerald-500/20
    transition-all duration-300 cursor-pointer
    ${activeBox === "flags" ? "shine-click" : ""}`}
>
          <CardHeader className="flex justify-between items-center border-b border-slate-800">

<div>

<CardTitle className="text-2xl font-bold">
{t("Flags by Type")}
</CardTitle>

<p className="text-slate-500 text-sm mt-1">
{t("Distribution of feature flags")}
</p>

</div>

<div className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm font-semibold">

{totalFlags} {t("Flags")}

</div>

</CardHeader>

          <CardContent className="pt-10">
            <div className="space-y-4">

              <div className="space-y-5 mt-4">

  <div className="flex items-center gap-4">

    <span className="w-24 text-slate-400">
      {t("Enabled")}
    </span>

    <div className="flex-1 h-3 bg-slate-800 rounded-full shadow-inner">

      <div
  className="progress-animate h-3 rounded-full bg-emerald-500"
  style={{
    width: `${
      totalFlags === 0
        ? 0
        : (enabledFlags / totalFlags) * 100
    }%`,
  }}
/>

    </div>

    <span>{enabledFlags}</span>

  </div>

  <div className="flex items-center gap-4">

    <span className="w-24 text-slate-400">
      {t("Disabled")}
    </span>

    <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">

      <div
  className="h-3 rounded-full bg-red-500 transition-all duration-1000"
  style={{
    width: `${
      totalFlags === 0
        ? 0
        : ((totalFlags - enabledFlags) / totalFlags) * 100
    }%`,
  }}
/>

    </div>

    <span>{totalFlags - enabledFlags}</span>

  </div>

</div>

            </div>
          </CardContent>
        </Card>

<Card
  onClick={() => {
    setActiveBox("flags");
    setTimeout(() => setActiveBox(""), 800);
  }}
  className={`bg-slate-900/90 border border-slate-800 rounded-2xl shadow-lg
    hover:border-emerald-500 hover:shadow-emerald-500/20
    transition-all duration-300 cursor-pointer
    ${activeBox === "flags" ? "shine-click" : ""}`}
>
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="text-2xl text-white">
              {t("Recent Audit Logs")}
            </CardTitle>

            <span
  onClick={() => navigate("/audit-logs")}
  className="text-emerald-400 text-sm cursor-pointer hover:underline"
>
  {t("View All")}
</span>
          </CardHeader>

          <CardContent className="space-y-6">

  {auditLogs.length === 0 ? (

    <p className="text-slate-500">
      {t("No audit logs available")}
    </p>

  ) : (

[...auditLogs]
  .reverse()
  .slice(0, 5)
  .map((log) => (
    <div
key={log.id}
className="flex justify-between items-center bg-slate-800 rounded-xl p-4 hover:bg-slate-700 transition mb-3"
>
      <div>

<p className="font-bold text-white">
{log.action_type}
</p>



</div>

      <p className="text-slate-400 text-sm">
        {log.flag_key}
      </p>

      <div className="text-right">

<p className="text-xs text-green-400">
{new Date(log.created_at).toLocaleDateString()}
</p>

<p className="text-xs text-slate-500">
{new Date(log.created_at).toLocaleTimeString()}
</p>

</div>
    </div>
))

  )}

</CardContent>
        </Card>

      </div>

    </div>
  );
}