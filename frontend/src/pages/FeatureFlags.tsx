import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Trash2} from "lucide-react";
import { getEnvironments } from "../api/environments";
import {
  getFeatureFlags,
  createFeatureFlag,
  updateFeatureFlag,
  toggleFeatureFlag,
  deleteFeatureFlag,
} from "../api/featureFlag";
import { useTranslation } from "react-i18next";
import { useEnvironment } from "./EnvironmentContext";

interface FeatureFlag {
  id: number;
  name: string;
  key: string;
  description?: string;
  type: string;
  enabled: boolean;
  environment_id: number;
  status?: "Live" | "Cached";
  lastUpdated?: string;
}

export default function FeatureFlags() {

  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const { t } = useTranslation();


  const { selectedEnvironment } = useEnvironment();

  const [search, setSearch] = useState("");

  const [environments, setEnvironments] = useState<any[]>([]);

  const [editingFlag, setEditingFlag] = useState<FeatureFlag | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    key: "",
    description: "",
    type: "boolean",
    enabled: false,
    environment_id: 0,
  });

  const navigate = useNavigate();


  // Fetch flags
  const loadFlags = async () => {
  try {
    const data = await getFeatureFlags();

const filteredData = selectedEnvironment
  ? data.filter(
      (flag: FeatureFlag) =>
        flag.environment_id === selectedEnvironment.id
    )
  : data;

setFlags(filteredData);

  } catch (error: any) {
  console.log(error);
  console.log(error.response);
  console.log(error.response?.data);

  alert(JSON.stringify(error.response?.data));
} finally {
    setLoading(false);
  }
};


  useEffect(() => {
  loadFlags();
}, [selectedEnvironment]);


  // Create flag
  const handleCreate = async () => {
  alert("Save clicked");

  try {
    console.log(formData);

    const result = await createFeatureFlag(formData);

    console.log("Created:", result);

    alert("Created Successfully");

    setShowModal(false);

    setFormData({
      name: "",
      key: "",
      description: "",
      enabled: false,
      environment_id: 0,
      type: "boolean",
    });

    loadFlags();

  } catch (error: any) {
    console.log(error);
    console.log(error.response);
    console.log(error.response?.data);

    alert(JSON.stringify(error.response?.data));
  }
};


  const filteredFlags = flags.filter((flag) =>
    flag.name.toLowerCase().includes(search.toLowerCase()) ||
    flag.key.toLowerCase().includes(search.toLowerCase())
  );

  const handleToggle = async (flag: FeatureFlag) => {
  setFlags((prev) =>
    prev.map((f) =>
      f.id === flag.id
        ? { ...f, enabled: !f.enabled }
        : f
    )
  );

  try {
    await toggleFeatureFlag(flag.id);
    loadFlags();
  } catch (error) {
    loadFlags();
    console.log(error);
  }
};



const handleDelete = async (id:number) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this flag?"
  );

  if(!confirmDelete) return;


  try {

    await deleteFeatureFlag(id);
    loadFlags();

  } catch(error) {
    console.log("Delete failed", error);
  }

};

const saveEdit = async () => {
  if (!editingFlag) return;

  try {
    const data = {
      name: editingFlag.name,
      key: editingFlag.key,
      description: editingFlag.description,
      type: editingFlag.type,
      enabled: editingFlag.enabled,
      environment_id: editingFlag.environment_id,
    };

    console.log("Updating flag:", data);

    await updateFeatureFlag(editingFlag.id, data);

    alert("Feature Flag updated successfully");

    setEditingFlag(null);
    loadFlags();

  } catch (error: any) {
    console.log("Update failed", error);
    console.log("Backend error:", error.response?.data);

    alert(JSON.stringify(error.response?.data));
  }
};



const handleEdit = async (flag: FeatureFlag) => {
  try {
    const data = {
      name: flag.name,
      key: flag.key,
      description: flag.description,
      enabled: flag.enabled,
      environment_id: flag.environment_id
    };

    console.log("Sending update:", data);

    await updateFeatureFlag(flag.id, data);

    loadFlags();

  } catch(error) {
    console.log("Update failed", error);
  }
};
  return (

    <div className="space-y-6">


      {/* Header */}

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold font-mono">
            {t("Feature Flags")}
          </h1>

          <p className="text-slate-400">
            {t("Manage feature toggles")}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 mb-6">

<div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
<p className="text-slate-400 text-sm">
{t("Total Flags")}
</p>
<h2 className="text-3xl font-bold text-green-400">
{flags.length}
</h2>
</div>

<div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
<p className="text-slate-400 text-sm">
{t("Enabled")}
</p>
<h2 className="text-3xl font-bold text-green-400">
{flags.filter(f=>f.enabled).length}
</h2>
</div>

<div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
<p className="text-slate-400 text-sm">
{t("Disabled")}
</p>
<h2 className="text-3xl font-bold text-red-400">
{flags.filter(f=>!f.enabled).length}
</h2>
</div>

</div>


        <button
onClick={() => {
  console.log("Create clicked");
  setShowModal(true);
}}          
className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-black font-semibold px-5 py-3 rounded-xl shadow-lg transition-all hover:scale-105"
>
          <Plus size={18}/>
          {t("Create Flag")}
        </button>

      </div>




      {/* Search */}

<div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 max-w-md shadow-md">
        <Search size={18}/>

        <input
          className="bg-transparent outline-none w-full"
          placeholder="Search flags..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>




      {/* Table */}

<div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg shadow-black/20">
      {loading ? (

        <p className="p-5">
          {t("Loading...")}
        </p>

      ) : (

        <table className="w-full">

<thead className="bg-slate-800 sticky top-0 z-10">
  <tr>
    <th className="p-3 text-left">{t("Name")}</th>
    <th className="p-3 text-left">{t("Key")}</th>
    <th className="p-3 text-left">{t("Description")}</th>
    <th className="p-3 text-left">{t("Type")}</th>
    <th className="p-3 text-left">{t("Status")}</th>

    <th className="p-3 text-left">{t("Actions")}</th>
<th className="p-3 text-left">{t("Last Updated")}</th>
<th className="p-3 text-left">{t("Source")}</th>

  </tr>

</thead>


          <tbody>

          {filteredFlags.map((flag)=>(

            <tr
              key={flag.id}
              className="border-t border-slate-800 hover:bg-slate-800/60 transition-colors duration-200"
            >

              <td className="p-3">

  <button
onClick={() => navigate(`/flags/${flag.id}`)}
    className="font-semibold text-green-400 hover:text-green-300 transition"
  >
    {flag.name || flag.key}
  </button>

</td>
              <td className="p-3 font-mono">
                {flag.key}
              </td>

              <td className="p-3">
                {flag.description || "-"}
              </td>

              <td className="p-3">
                {flag.type}
              </td>



              <td className="p-3">
  <span
    className={`px-3 py-1 rounded-full text-xs font-semibold ${
      flag.enabled
        ? "bg-green-500/20 text-green-400"
        : "bg-red-500/20 text-red-400"
    }`}
  >
    {flag.enabled ? t("ON") : t("OFF")}
  </span>
</td>


              <td className="p-3">
  {flag.lastUpdated || t("Just now")}
</td>

<td className="p-3">

  <span
    className={`px-3 py-1 rounded text-sm ${
      flag.status === "Cached"
        ? "bg-green-700"
        : "bg-blue-700"
    }`}
  >
    {flag.status || t("Live")}
  </span>

</td>

               <td className="p-3">

  <div className="flex items-center gap-4">

    {/* Toggle Switch */}
    <button
      onClick={() => handleToggle(flag)}
      className={`relative inline-flex h-6 w-11 rounded-full transition-all duration-300 ${
        flag.enabled ? "bg-green-500" : "bg-slate-600"
      }`}
    >
      <span
  className={`absolute h-5 w-5 rounded-full bg-white transition-transform duration-300 ${
    flag.enabled ? "right-0.5" : "left-0.5"
  }`}
/>
    </button>

    {/* Edit */}
    <button
      onClick={() => setEditingFlag(flag)}
      className="text-green-400 hover:text-green-300"
    >
<span className="hover:text-green-300 transition font-medium">
  {t("Edit")}
</span>
    </button>

    {/* Delete Icon */}
    <button
      onClick={() => handleDelete(flag.id)}
      className="text-red-500 hover:text-red-400"
    >
<Trash2
    size={18}
    className="hover:scale-110 transition"
/>
    </button>

  </div>

</td>

            </tr>

          ))}

          </tbody>

        </table>

      )}

      </div>





      {/* Create Modal */}

      {showModal && (

<div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
  <div className="w-[400px] bg-slate-900 border border-slate-700 rounded-3xl p-4 shadow-2xl">


            <h2 className="text-3xl font-bold text-green-400">
{t("Create Feature Flag")}
</h2>

<p className="text-slate-400 mt-1 mb-4">
{t("Create a new feature flag for your application.")}
</p>


            <input
className="w-full h-11 mb-4 bg-slate-900 border border-slate-600 rounded-2xl px-6 text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500 outline-none transition"
placeholder="Name"
              value={formData.name}
              onChange={(e)=>
                setFormData({
                  ...formData,
                  name:e.target.value
                })
              }
            />


            <input
className="w-full h-11 mb-4 bg-slate-900 border border-slate-600 rounded-2xl px-5 text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500 outline-none transition"
placeholder="Key"
              value={formData.key}
              onChange={(e)=>
                setFormData({
                  ...formData,
                  key:e.target.value
                })
              }
            />


            <input
className="w-full h-11 mb-4 bg-slate-900 border border-slate-600 rounded-2xl px-5 text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500 outline-none transition"
placeholder="Description"
              value={formData.description}
              onChange={(e)=>
                setFormData({
                  ...formData,
                  description:e.target.value
                })
              }
            />

            <select

className="w-full h-11 mb-4 bg-slate-900 border border-slate-600 rounded-2xl px-5 text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500 outline-none transition"

value={formData.type}
  onChange={(e) =>
    setFormData({
      ...formData,
      type: e.target.value,
    })
  }
>
  <option value="boolean">{t("Boolean")}</option>
  <option value="string">{t("String")}</option>
  <option value="number">{t("Number")}</option>
</select>

<select
  className="w-full h-11 mb-4 bg-slate-900 border border-slate-600 rounded-2xl px-5 text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500 outline-none transition"
  value={formData.environment_id}
  onChange={(e) =>
    setFormData({
      ...formData,
      environment_id: Number(e.target.value),
    })
  }
>
  <option value={0}>{t("Select Environment")}</option>

  {environments.map((env: any) => (
    <option key={env.id} value={env.id}>
      {env.name}
    </option>
  ))}
</select>

            <div className="flex justify-center gap-5 mt-8">

<button
type="button"
onClick={handleCreate}
className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-xl font-semibold text-black"
>
{t("Save")}
</button>

<button
type="button"
onClick={() => setShowModal(false)}
className="bg-slate-300 hover:bg-slate-400 text-black px-8 py-3 rounded-xl font-semibold"
>
{t("Cancel")}
</button>

</div>


          </div>

        </div>

      )}

      {editingFlag && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

    <div className="bg-[#111827] text-white w-[420px] rounded-2xl shadow-xl p-6 border border-gray-700">

      <h2 className="text-2xl font-bold mb-6 text-green-400">
        {t("Edit Feature Flag")}
      </h2>

      <label className="block text-sm mb-2 text-gray-300">
        {t("Feature Name")}
      </label>

      <input
        className="w-full bg-[#1f2937] border border-gray-600 rounded-lg p-3 mb-4 text-white"
        value={editingFlag.name}
        onChange={(e) =>
          setEditingFlag({
            ...editingFlag,
            name: e.target.value
          })
        }
      />


      <label className="block text-sm mb-2 text-gray-300">
        {t("Key")}
      </label>

      <input
        className="w-full bg-[#1f2937] border border-gray-600 rounded-lg p-3 mb-4 text-white"
        value={editingFlag.key}
        onChange={(e) =>
          setEditingFlag({
            ...editingFlag,
            key: e.target.value
          })
        }
      />


      <label className="block text-sm mb-2 text-gray-300">
        {t("Description")}
      </label>

      <textarea
        className="w-full bg-[#1f2937] border border-gray-600 rounded-lg p-3 mb-4 text-white"
        value={editingFlag.description || ""}
        onChange={(e) =>
          setEditingFlag({
            ...editingFlag,
            description: e.target.value
          })
        }
      />


      <div className="flex items-center gap-3 mb-6">

        <input
          type="checkbox"
          checked={editingFlag.enabled}
          onChange={(e) =>
            setEditingFlag({
              ...editingFlag,
              enabled: e.target.checked
            })
          }
          className="w-5 h-5 accent-green-500"
        />

        <span className="text-gray-300">
          {t("Enable Feature")}
        </span>

      </div>


      <div className="flex justify-end gap-3">

        <button
          className="px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
          onClick={() => setEditingFlag(null)}
        >
          {t("Cancel")}
        </button>


        <button
          className="px-5 py-2 rounded-lg bg-green-500 text-black font-semibold hover:bg-green-400"
          onClick={saveEdit}
        >
          {t("Save")}
        </button>

      </div>

    </div>

  </div>
)}

    </div>

  );
}