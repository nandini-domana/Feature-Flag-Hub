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

import { useEffect, useState } from "react";
import { getFeatureFlags } from "../api/featureFlag";
import { getAuditLogs } from "../api/auditLogs";
import { getTargetingRules } from "../api/targeting";
import { useNavigate } from "react-router-dom";


export default function Dashboard() {

  const navigate = useNavigate();

const[auditLogs, setAuditLogs] = useState<any[]>([]);
const [totalFlags, setTotalFlags] = useState(0);
const [enabledFlags, setEnabledFlags] = useState(0);

const [stats, setStats] = useState([
  {
    title: "Total Flags",
    value: "0",
    description: "Active feature toggles",
    icon: Flag,
  },
  {
    title: "Enabled Flags",
    value: "0",
    description: "Currently returning true",
    icon: CheckCircle2,
  },
  {
    title: "Active Rules",
    value: "0",
    description: "Complex targeting conditions",
    icon: Layers,
  },
  {
    title: "Recent Changes",
    value: "0",
    description: "Audit log entries",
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

    let totalRules = 0;

    for (const flag of flags) {
      try {
        const rules = await getTargetingRules(flag.id);
        totalRules += rules.length;
      } catch {}
    }
    setAuditLogs(logs);

    setStats([
      {
        title: "Total Flags",
        value: String(flags.length),
        description: "Active feature toggles",
        icon: Flag,
      },
      {
        title: "Enabled Flags",
        value: String(flags.filter((f:any) => f.enabled).length),
        description: "Currently returning true",
        icon: CheckCircle2,
      },
      {
        title: "Active Rules",
        value: String(totalRules),
        description: "Complex targeting conditions",
        icon: Layers,
      },
      {
  title: "Recent Changes",
  value: logs.length > 99 ? "99+" : String(logs.length),
  description: "Audit log entries",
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

      <div>
        <h1 className="text-4xl font-black tracking-tight">
          System Overview
        </h1>

        <p className="text-slate-400 mt-2 text-lg">
          Viewing metrics across all environments
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Card
              key={item.title}
              className="bg-slate-900 border-slate-800 rounded-xl"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-slate-400 text-sm">
                  {item.title}
                </CardTitle>

                <Icon className="h-5 w-5 text-slate-500" />
              </CardHeader>

              <CardContent>
                <h2 className="text-4xl font-bold text-white">
                  {item.value}
                </h2>

                <p className="text-xs text-slate-500 mt-2">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <Card className="bg-slate-900 border-slate-800 min-h-[320px]">
          <CardHeader>
            <CardTitle className="text-2xl text-white">
              Flags by Type
            </CardTitle>

            <p className="text-slate-500 text-sm">
              Distribution of flag return values
            </p>
          </CardHeader>

          <CardContent className="pt-10">
            <div className="space-y-4">

              <div className="space-y-5">

  <div className="flex items-center gap-4">

    <span className="w-24 text-slate-400">
      Enabled
    </span>

    <div className="flex-1 h-3 bg-slate-800 rounded-full">

      <div
        className="h-3 rounded-full bg-emerald-500"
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
      Disabled
    </span>

    <div className="flex-1 h-3 bg-slate-800 rounded-full">

      <div
        className="h-3 rounded-full bg-red-500"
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

        <Card className="bg-slate-900 border-slate-800 min-h-[320px]">
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="text-2xl text-white">
              Recent Audit Logs
            </CardTitle>

            <span
  onClick={() => navigate("/audit-logs")}
  className="text-emerald-400 text-sm cursor-pointer hover:underline"
>
  View All
</span>
          </CardHeader>

          <CardContent className="space-y-6">

  {auditLogs.length === 0 ? (

    <p className="text-slate-500">
      No audit logs available
    </p>

  ) : (

[...auditLogs].reverse().slice(0, 5).map((log) => (
      <div key={log.id}>

        <p className="font-semibold">
          {log.action}
        </p>

        <p className="text-slate-500 text-sm">
          {log.time}
        </p>

      </div>

    ))

  )}

</CardContent>
        </Card>

      </div>

    </div>
  );
}