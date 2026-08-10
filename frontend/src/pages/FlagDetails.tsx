import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getFeatureFlags } from "../api/featureFlag";
import { getMetrics } from "../api/evaluation";
import { useTranslation } from "react-i18next";
import {
  getPercentageRollout,
  savePercentageRollout,
} from "../api/percentageRollout";
import {
  getWhitelistUsers,
  addWhitelistUser,
  deleteWhitelistUser,
  getGroups,
  deleteGroup,
  addGroupTarget,
  createGroup,
  getTargetingRules,
  createTargetingRule,
  deleteTargetingRule,
} from "../api/targeting";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Shield,
  Users,
  Users2,
  Percent,
  Calendar,
  Settings,
  Play,
  BarChart3,
} from "lucide-react";

interface FeatureFlag {
  id: number;
  name: string;
  key: string;
  description?: string;
  enabled: boolean;
}

interface Rule {
  id: number;
  flag_id: number;
  condition: string;
  value: string;
  enabled: boolean;
  priority: number;
}

export default function FlagDetails() {
  const { id } = useParams();

  console.log(id);

  const navigate = useNavigate();

  const [flag, setFlag] = useState<FeatureFlag | null>(null);

  const [users, setUsers] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [rules, setRules] = useState<Rule[]>([]);

  const [userId, setUserId] = useState("");

  const [message, setMessage] = useState("");

  const [groupName, setGroupName] = useState("");

  const { t } = useTranslation();
  

  const [ruleType, setRuleType] = useState("");

  const [ruleValue, setRuleValue] = useState("");

  const [selectedGroup, setSelectedGroup] =
    useState<number | null>(null);

  const [rollout, setRollout] = useState(50);
  const [metrics, setMetrics] = useState<any>(null);
const [days, setDays] = useState(7);
  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [activeTab, setActiveTab] =
    useState("targeting");

  const tabs = [
    {
      id: "targeting",
      label: "Targeting Rules",
      icon: Shield,
    },
    {
      id: "whitelist",
      label: "User Whitelist",
      icon: Users,
    },
    {
      id: "groups",
      label: "Group Targeting",
      icon: Users2,
    },
    {
      id: "rollout",
      label: "Percentage Rollout",
      icon: Percent,
    },
    {
      id: "schedule",
      label: "Schedule",
      icon: Calendar,
    },
    {
      id: "overrides",
      label: "Overrides",
      icon: Settings,
    },
    {
      id: "metrics",
      label: "Metrics",
      icon: BarChart3,
    },
    {
      id: "evaluate",
      label: "Evaluate",
      icon: Play,
    },
  ];

  useEffect(() => {
    loadData();
  }, [id,days]);

  async function loadData() {
    try {
      const flags = await getFeatureFlags();

      const selected = flags.find(
        (item: FeatureFlag) =>
          item.id === Number(id)
      );

      if (!selected) return;

      setFlag(selected);

      try {
  const rolloutData = await getPercentageRollout(selected.id);
  setRollout(rolloutData.percentage ?? 0);
} catch (error) {
  console.log("Percentage Rollout API failed");
  setRollout(0);
}

      try {
  const userData =
    await getWhitelistUsers(selected.id);

  setUsers(userData);

} catch(error) {
  console.log("Whitelist API failed");
  setUsers([]);
}

const metricsData = await getMetrics(
  String(selected.id),
  days
);

setMetrics(metricsData);

      const groupData = await getGroups();

      setGroups(groupData);

      try {
  const ruleData =
    await getTargetingRules(selected.id);

  setRules(ruleData);

} catch(error) {
  console.log("Rules API failed");
  setRules([]);
}

    } catch (error) {
      console.log(error);
    }
  }

  const handleAddUser = async () => {
    if (!userId || !flag) return;

    const result = await addWhitelistUser(
  flag.id,
  Number(userId)
);

setMessage(result.message);

setUserId("");

loadData();

setTimeout(() => {
  setMessage("");
}, 3000);
  };


const handleCreateGroup = async () => {

  if(!groupName.trim()) return;

  try {

    await createGroup({
      name: groupName
    });

    setGroupName("");

    await loadData();

  } catch(error) {
    console.log(error);
  }

};

  const handleAddGroup = async (groupId:number) => {

  if (!flag) return;

  try {

    const response = await addGroupTarget(
      flag.id,
      groupId
    );

    console.log(response);

    alert("Group added successfully");

  } catch(error) {

    console.log(error);
    alert("Failed to add group");

  }

};

  const handleAddRule = async () => {
    if (!ruleType || !ruleValue || !flag)
      return;

    await createTargetingRule(flag.id, {
      condition: ruleType,
      value: ruleValue,
      enabled: true,
      priority: 1
    });

    setRuleType("");
    setRuleValue("");

    loadData();
  };

  const handleSaveRollout = async () => {
  if (!flag) return;

  try {
    const result = await savePercentageRollout({
  flag_id: flag.id,
  percentage: rollout,
});

    setMessage(result.message);

    setTimeout(() => {
      setMessage("");
    }, 3000);

  } catch (error) {
    console.log(error);
    setMessage("Failed to save rollout");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  }
};

  const handleSaveSchedule = () => {
    alert("Schedule saved");
  };

  if (!flag) {
    return <div>Loading...</div>;
  }

const evaluateFlag = () => {
  fetch(`http://127.0.0.1:8000/evaluate/${flag.id}/evaluate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      country: "India",
    }),
  })
    .then(res => res.json())
    .then(data => console.log(data));
};

  return (
    <div className="max-w-5xl mx-auto space-y-6 px-4">

<button
  onClick={() => navigate(-1)}
  className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg mb-4"
>
  {t("← Back")}
</button>

<div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
  <div className="flex justify-between items-start">

    <div>

      <h1 className="text-3xl font-bold text-green-400">
        {flag.name}
      </h1>

      <p className="text-slate-400 mt-1">
        {flag.key}
      </p>

      <p className="text-slate-500 text-sm mt-4">
        {flag.description || t("No description available")}
      </p>

    </div>

    <div className="text-right">

      <span
        className={`px-4 py-2 rounded-full text-sm font-semibold ${
          flag.enabled
            ? "bg-green-600 text-white"
            : "bg-red-600 text-white"
        }`}
      >
        {flag.enabled ? t("Enabled") : t("Disabled")}
      </span>

      <button
        onClick={() => navigate(`/evaluate/${flag.id}`)}
        className="block mt-5 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg"
      >
        {t("Evaluate Flag")}
      </button>

    </div>

  </div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8 pt-6 border-t border-slate-700">
<div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">{t("Type")}</p>
      <p className="font-bold mt-1">{t("Boolean")}</p>
    </div>

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">{t("Owner")}</p>
      <p className="font-bold mt-1">{t("Admin")}</p>
    </div>

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">{t("Default Value")}</p>
      <p className="font-bold text-green-400 mt-1">{t("False")}</p>
    </div>

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">{t("Last Updated")}</p>
      <p className="font-bold mt-1">{t("Just Now")}</p>
    </div>

  </div>

</div>

<div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
    {tabs.map((tab) => {

      const Icon = tab.icon;

      return (
        <button
          key={tab.id}
          onClick={() => {
            console.log("Clicked tab:", tab.id);
            setActiveTab(tab.id);
          }}
          className={`group flex items-center gap-2 whitespace-nowrap px-5 py-3 rounded-xl border transition-all duration-300 font-medium ${
activeTab===tab.id
? "bg-gradient-to-r from-green-500 to-emerald-600 border-green-500 text-white shadow-lg shadow-green-500/30 scale-105"
: "bg-slate-900 border-slate-700 text-slate-300 hover:border-green-500 hover:text-green-400 hover:-translate-y-1"
}`}
        >
          <Icon
size={18}
className="group-hover:rotate-6 transition-transform duration-300"
/>
          {tab.label}
        </button>
      );

    })}

  </div>


{activeTab === "targeting" && (

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-lg hover:shadow-green-500/10 transition-all duration-300">

    <h2 className="text-green-400 text-2xl font-bold mb-5">
      {t("Targeting Rules")}
    </h2>


    <div className="flex gap-3">

      <select
        className="bg-slate-800 p-2 rounded-lg"
        value={ruleType}
        onChange={(e) => setRuleType(e.target.value)}
      >
        <option value="">
          {t("Select Rule")}
        </option>

        <option value="country">
          {t("Country")}
        </option>

        <option value="role">
          {t("Role")}
        </option>

        <option value="percentage">
          {t("Percentage")}
        </option>

      </select>


      <input
        className="bg-slate-800 p-2 rounded-lg flex-1"
        placeholder="Enter value"
        value={ruleValue}
        onChange={(e) => setRuleValue(e.target.value)}
      />


      <button
        onClick={handleAddRule}
        className="bg-green-600 hover:bg-green-700 px-5 rounded-lg"
      >
        {t("Add")}
      </button>

    </div>


    <div className="mt-6 space-y-3">

      {rules.length === 0 ? (

        <p className="text-slate-400">
          {t("No targeting rules available")}
        </p>

      ) : (

        rules.map((rule) => (

          <div
  key={rule.id}
  className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex justify-between items-center hover:border-green-500 transition-all"
>
  <div className="flex items-center gap-3">

    <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
      🎯
    </div>

    <div>
      <p className="font-semibold text-white">
        {t(rule.condition)}
      </p>

      <p className="text-sm text-slate-400 mt-1">
        {t("Value")}: {rule.value}
      </p>

      <p className="text-xs text-slate-500 mt-1">
        {t("Priority")}: {rule.priority}
      </p>
    </div>

  </div>

  <div className="flex items-center gap-3">

    <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
      {rule.enabled ? t("Enabled") : t("Disabled")}
    </span>

    <button
      onClick={async () => {
        await deleteTargetingRule(rule.id);
        loadData();
      }}
      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg"
    >
      {t("Delete")}
    </button>

  </div>

</div>

        ))

      )}

    </div>

  </div>

)}

{activeTab === "metrics" && (
  <div>
    <h2 className="text-2xl font-bold mb-4">
      {t("Evaluation Metrics")}
    </h2>

    <div className="flex gap-3 mb-5">

  {[7, 30, 90].map((value) => (
    <button
      key={value}
      onClick={async () => {
        setDays(value);
        const data = await getMetrics(String(flag.id), value);
        setMetrics(data);
      }}
      className={`px-4 py-2 rounded-lg ${
        days === value
          ? "bg-green-600"
          : "bg-slate-700"
      }`}
    >
      {value}D
    </button>
  ))}

</div>


<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

  <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
    <p className="text-slate-400 text-sm">📊 {t("Total Evaluations")}</p>
    <h2 className="text-4xl font-bold text-green-400 mt-3">
      {metrics?.total || 0}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
    <p className="text-slate-400 text-sm">✅ {t("Enabled")}</p>
    <h2 className="text-4xl font-bold text-green-500 mt-3">
      {metrics?.enabled || 0}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
    <p className="text-slate-400 text-sm">❌ {t("Disabled")}</p>
    <h2 className="text-4xl font-bold text-red-500 mt-3">
      {metrics?.disabled || 0}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
    <p className="text-slate-400 text-sm">📈 {t("Growth")}</p>

    <h2
      className={`text-4xl font-bold mt-3 ${
        (metrics?.growth ?? 0) >= 0
          ? "text-green-400"
          : "text-red-500"
      }`}
    >
      {(metrics?.growth ?? 0) >= 0 ? "▲" : "▼"}{" "}
      {metrics?.growth ?? 0}%
    </h2>

    <p className="text-xs text-slate-500 mt-2">
      {t("Compared to previous period")}
    </p>
  </div>

</div>
    

<div className="bg-slate-900 rounded-xl p-6 mt-6">

  <h3 className="text-xl font-semibold mb-4">
    {t("Evaluation Trend")}
  </h3>

  <ResponsiveContainer
  width="100%"
  height={300}
>
  <BarChart data={metrics?.chart || []}>

    <CartesianGrid
      stroke="#334155"
      strokeDasharray="3 3"
    />

    <XAxis
      dataKey="hour"
      tick={{ fill: "#94a3b8", fontSize: 12 }}
    />

    <YAxis
      tick={{ fill: "#94a3b8" }}
    />

    <Tooltip />

    <Bar
      dataKey="count"
      fill="#22c55e"
      radius={[6, 6, 0, 0]}
      barSize={50}
    />

  </BarChart>
</ResponsiveContainer>

</div>


  </div>
)}


{activeTab==="whitelist" && (

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-green-500/10 transition-all duration-300">

<h2 className="text-xl font-bold">
{t("User Whitelist")}
</h2>

{message && (
  <p className="text-green-400 mt-3">
    {message}
  </p>
)}

<div className="flex gap-3 mt-4">

<input
className="bg-slate-800 p-2 rounded flex-1"
placeholder="User ID"
value={userId}
onChange={(e)=>setUserId(e.target.value)}
/>

<button
onClick={handleAddUser}
className="bg-green-600 px-4 rounded"
>
{t("Add User")}
</button>

</div>

<div className="space-y-2 mt-5">

{users.map((user)=>(

<div
key={user.id}
className="bg-slate-800 p-3 rounded flex justify-between items-center"
>

<span>
{t("User ID")}: {user.user_id  || user.id}
</span>

<button
onClick={async()=>{

  await deleteWhitelistUser(
    flag.id,
    user.user_id || user.id
  );

  loadData();

}}
className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
>
{t("Delete")}
</button>

</div>

))}

</div>

</div>

)}

{activeTab==="groups" && (

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-lg hover:shadow-green-500/10 transition-all duration-300">

<h2 className="text-xl font-bold">
{t("Group Targeting")}
</h2>

<div className="mt-5 bg-slate-800 p-4 rounded-lg">

<h3 className="text-sm text-slate-400 mb-3">
{t("Create New Group")}
</h3>

<div className="flex gap-3">

<input
className="bg-slate-700 p-2 rounded flex-1"
placeholder="Enter group name"
value={groupName}
onChange={(e)=>setGroupName(e.target.value)}
/>

<button
onClick={handleCreateGroup}
className="bg-green-600 px-4 rounded"
>
{t("Add Group")}
</button>

</div>

</div>

<h3 className="text-sm text-slate-400 mb-3">
{t("Available Groups")}
</h3>

<div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5">

{groups.map((group) => (

  <div
    key={group.id}
    className="bg-slate-800 p-3 rounded flex justify-between items-center"
  >

    <button
      onClick={() => handleAddGroup(group.id)}
      className="text-left hover:text-green-400"
    >
      {group.name}
    </button>

    {group.id > 3 && (
      <button
        onClick={async () => {
          await deleteGroup(group.id);
          loadData();
        }}
        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
      >
        {t("Delete")}
      </button>
    )}

  </div>

))}

</div>

</div>

)}

{activeTab==="rollout" && (

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-lg hover:shadow-green-500/10 transition-all duration-300">

<h2 className="text-xl font-bold">
{t("Percentage Rollout")}
</h2>

{message && (
  <p className="text-green-400 mt-3">
    {message}
  </p>
)}

<input
type="range"
min="0"
max="100"
value={rollout}
onChange={(e)=>setRollout(Number(e.target.value))}
className="w-full mt-5"
/>

<p className="mt-3 text-green-400">
{t("Current")}: {rollout}%
</p>

<button
onClick={handleSaveRollout}
className="mt-4 bg-green-600 px-4 py-2 rounded"
>
{t("Save Rollout")}
</button>

</div>

)}

{activeTab==="schedule" && (

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-lg hover:shadow-green-500/10 transition-all duration-300">

<h2 className="text-xl font-bold">
{t("Schedule")}
</h2>

<div className="grid md:grid-cols-2 gap-4 mt-5">

<input
type="datetime-local"
value={startDate}
onChange={(e)=>setStartDate(e.target.value)}
className="bg-slate-800 p-2 rounded"
/>

<input
type="datetime-local"
value={endDate}
onChange={(e)=>setEndDate(e.target.value)}
className="bg-slate-800 p-2 rounded"
/>

</div>

<button
onClick={handleSaveSchedule}
className="bg-green-600 px-4 py-2 rounded mt-4"
>
{t("Save Schedule")}
</button>

</div>

)}

{activeTab==="overrides" && (

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-lg hover:shadow-green-500/10 transition-all duration-300">

<h2 className="text-xl font-bold">
{t("Environment Overrides")}
</h2>

<button
onClick={()=>navigate(`/environment-overrides/${flag.id}`)}
className="mt-4 bg-blue-600 px-4 py-2 rounded"
>
{t("Open Overrides")}
</button>

</div>

)}

{activeTab==="evaluate" && (

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 shadow-lg hover:shadow-green-500/10 transition-all duration-300">

<h2 className="text-xl font-bold">
{t("Evaluate Feature Flag")}
</h2>

<button
onClick={()=>navigate(`/evaluate/${flag.id}`)}
className="mt-4 bg-green-600 px-5 py-2 rounded"
>
{t("Open Evaluation")}
</button>

</div>

)}

</div>
);
}