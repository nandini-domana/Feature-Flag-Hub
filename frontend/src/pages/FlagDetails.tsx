import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getFeatureFlags } from "../api/featureFlag";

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
  Shield,
  Users,
  Users2,
  Percent,
  Calendar,
  Settings,
  Play,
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
  type: string;
  value: string;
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
  

  const [ruleType, setRuleType] = useState("");

  const [ruleValue, setRuleValue] = useState("");

  const [selectedGroup, setSelectedGroup] =
    useState<number | null>(null);

  const [rollout, setRollout] = useState(50);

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
      id: "evaluate",
      label: "Evaluate",
      icon: Play,
    },
  ];

  useEffect(() => {
    loadData();
  }, [id]);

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
  const userData =
    await getWhitelistUsers(selected.id);

  setUsers(userData);

} catch(error) {
  console.log("Whitelist API failed");
  setUsers([]);
}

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
      type: ruleType,
      value: ruleValue,
    });

    setRuleType("");
    setRuleValue("");

    loadData();
  };

  const handleSaveRollout = () => {
    alert("Rollout saved");
  };

  const handleSaveSchedule = () => {
    alert("Schedule saved");
  };

  if (!flag) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 px-4">

<button
  onClick={() => navigate(-1)}
  className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg mb-4"
>
  ← Back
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
        {flag.description || "No description available"}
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
        {flag.enabled ? "Enabled" : "Disabled"}
      </span>

      <button
        onClick={() => navigate(`/evaluate/${flag.id}`)}
        className="block mt-5 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg"
      >
        Evaluate Flag
      </button>

    </div>

  </div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8 pt-6 border-t border-slate-700">
<div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">Type</p>
      <p className="font-bold mt-1">Boolean</p>
    </div>

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">Owner</p>
      <p className="font-bold mt-1">Admin</p>
    </div>

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">Default Value</p>
      <p className="font-bold text-green-400 mt-1">False</p>
    </div>

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:border-green-500 transition">
      <p className="text-slate-400 text-sm">Last Updated</p>
      <p className="font-bold mt-1">Just Now</p>
    </div>

  </div>

</div>

      <div className="flex gap-3 overflow-x-auto">

    {tabs.map((tab) => {

      const Icon = tab.icon;

      return (
        <button
          key={tab.id}
          onClick={() => {
            console.log("Clicked tab:", tab.id);
            setActiveTab(tab.id);
          }}
          className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-lg transition ${
            activeTab === tab.id
              ? "bg-green-600 text-white"
              : "bg-slate-800 hover:bg-slate-700"
          }`}
        >
          <Icon size={18} />
          {tab.label}
        </button>
      );

    })}

  </div>


{activeTab === "targeting" && (

  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

    <h2 className="text-green-400 text-2xl font-bold mb-5">
      Targeting Rules
    </h2>


    <div className="flex gap-3">

      <select
        className="bg-slate-800 p-2 rounded-lg"
        value={ruleType}
        onChange={(e) => setRuleType(e.target.value)}
      >
        <option value="">
          Select Rule
        </option>

        <option value="country">
          Country
        </option>

        <option value="role">
          Role
        </option>

        <option value="percentage">
          Percentage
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
        Add
      </button>

    </div>


    <div className="mt-6 space-y-3">

      {rules.length === 0 ? (

        <p className="text-slate-400">
          No targeting rules available
        </p>

      ) : (

        rules.map((rule) => (

          <div
            key={rule.id}
            className="bg-slate-800 rounded-lg p-4 flex justify-between items-center"
          >

            <span>
              {rule.type} : {rule.value}
            </span>


            <button
              onClick={async () => {

                await deleteTargetingRule(rule.id);

                loadData();

              }}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg"
            >
              Delete
            </button>


          </div>

        ))

      )}

    </div>

  </div>

)}

{activeTab==="whitelist" && (

<div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

<h2 className="text-xl font-bold">
User Whitelist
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
Add User
</button>

</div>

<div className="space-y-2 mt-5">

{users.map((user)=>(

<div
key={user.id}
className="bg-slate-800 p-3 rounded flex justify-between items-center"
>

<span>
User ID: {user.user_id  || user.id}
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
Delete
</button>

</div>

))}

</div>

</div>

)}

{activeTab==="groups" && (

<div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

<h2 className="text-xl font-bold">
Group Targeting
</h2>

<div className="mt-5 bg-slate-800 p-4 rounded-lg">

<h3 className="text-sm text-slate-400 mb-3">
Create New Group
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
Add Group
</button>

</div>

</div>

<h3 className="text-sm text-slate-400 mb-3">
Available Groups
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
        Delete
      </button>
    )}

  </div>

))}

</div>

</div>

)}

{activeTab==="rollout" && (

<div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

<h2 className="text-xl font-bold">
Percentage Rollout
</h2>

<input
type="range"
min="0"
max="100"
value={rollout}
onChange={(e)=>setRollout(Number(e.target.value))}
className="w-full mt-5"
/>

<p className="mt-3 text-green-400">
Current: {rollout}%
</p>

<button
onClick={handleSaveRollout}
className="mt-4 bg-green-600 px-4 py-2 rounded"
>
Save Rollout
</button>

</div>

)}

{activeTab==="schedule" && (

<div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

<h2 className="text-xl font-bold">
Schedule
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
Save Schedule
</button>

</div>

)}

{activeTab==="overrides" && (

<div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

<h2 className="text-xl font-bold">
Environment Overrides
</h2>

<button
onClick={()=>navigate(`/environment-overrides/${flag.id}`)}
className="mt-4 bg-blue-600 px-4 py-2 rounded"
>
Open Overrides
</button>

</div>

)}

{activeTab==="evaluate" && (

<div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

<h2 className="text-xl font-bold">
Evaluate Feature Flag
</h2>

<button
onClick={()=>navigate(`/evaluate/${flag.id}`)}
className="mt-4 bg-green-600 px-5 py-2 rounded"
>
Open Evaluation
</button>

</div>

)}

</div>
);
}