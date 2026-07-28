import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { getEnvironments } from "../api/environments";
import {
  getFeatureFlags,
  createFeatureFlag,
  updateFeatureFlag,
  toggleFeatureFlag,
  deleteFeatureFlag,
} from "../api/featureFlag";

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

    setFlags(data);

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
    getEnvironments().then((data) => {
  setEnvironments(data);
});
  }, []);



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
  try {
await toggleFeatureFlag(flag.id);
    loadFlags();
  } catch(error) {
    console.log("Toggle failed", error);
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
    await updateFeatureFlag(editingFlag.id, {
      name: editingFlag.name,
      key: editingFlag.key,
      description: editingFlag.description,
      enabled: editingFlag.enabled,
      environment_id: editingFlag.environment_id
    });

    setEditingFlag(null);
    loadFlags();

  } catch(error) {
    console.log("Update failed", error);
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
            Feature Flags
          </h1>

          <p className="text-slate-400">
            Manage feature toggles
          </p>
        </div>


        <button
onClick={() => {
  console.log("Create clicked");
  setShowModal(true);
}}          
className="flex items-center gap-2 text-green-600"
        >
          <Plus size={18}/>
          Create Flag
        </button>

      </div>




      {/* Search */}

      <div className="flex items-center gap-2 border border-slate-700 p-2 rounded w-full max-w-md">

        <Search size={18}/>

        <input
          className="bg-transparent outline-none w-full"
          placeholder="Search flags..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>




      {/* Table */}

      <div className="border border-slate-800 rounded">

      {loading ? (

        <p className="p-5">
          Loading...
        </p>

      ) : (

        <table className="w-full">

          <thead className="bg-slate-900">

  <tr>
    <th className="p-3 text-left">Name</th>
    <th className="p-3 text-left">Key</th>
    <th className="p-3 text-left">Description</th>
    <th className="p-3 text-left">Type</th>
    <th className="p-3 text-left">Status</th>

    <th className="p-3 text-left">Actions</th>
<th className="p-3 text-left">Last Updated</th>
<th className="p-3 text-left">Source</th>

  </tr>

</thead>


          <tbody>

          {filteredFlags.map((flag)=>(

            <tr
              key={flag.id}
              className="border-t border-slate-800"
            >

              <td className="p-3">

  <button
onClick={() => navigate(`/flags/${flag.id}`)}
    className="text-green-400 hover:underline"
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
                {flag.enabled ? "ON" : "OFF"}
              </td>


              <td className="p-3">
  {flag.lastUpdated || "Just now"}
</td>

<td className="p-3">

  <span
    className={`px-3 py-1 rounded text-sm ${
      flag.status === "Cached"
        ? "bg-green-700"
        : "bg-blue-700"
    }`}
  >
    {flag.status || "Live"}
  </span>

</td>

              <td className="p-3">

  <div className="flex gap-2">

    <button
      onClick={() => handleToggle(flag)}
      className="bg-yellow-600 px-3 py-1 rounded"
    >
      {flag.enabled ? "Disable" : "Enable"}
    </button>


    <button onClick={() => setEditingFlag(flag)}>
  Edit
</button>


    <button
      onClick={() => handleDelete(flag.id)}
      className="bg-red-600 px-3 py-1 rounded"
    >
      Delete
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

<div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">

          <div className="bg-slate-900 p-6 rounded w-96">


            <h2 className="text-xl font-bold mb-4">
              Create Feature Flag
            </h2>


            <input
              className="w-full mb-3 p-2 bg-slate-800 rounded"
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
              className="w-full mb-3 p-2 bg-slate-800 rounded"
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
              className="w-full mb-3 p-2 bg-slate-800 rounded"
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
  className="w-full mb-3 p-2 bg-slate-800 rounded"
  value={formData.type}
  onChange={(e) =>
    setFormData({
      ...formData,
      type: e.target.value,
    })
  }
>
  <option value="boolean">Boolean</option>
  <option value="string">String</option>
  <option value="number">Number</option>
</select>


            <select
  className="w-full mb-3 p-2 bg-slate-800 rounded"
  value={formData.environment_id}
  onChange={(e) =>
    setFormData({
      ...formData,
      environment_id: Number(e.target.value),
    })
  }
>
  <option value={0}>Select Environment</option>

  {environments.map((env: any) => (
    <option key={env.id} value={env.id}>
      {env.name}
    </option>
  ))}

  <select
  className="w-full mb-3 p-2 bg-slate-800 rounded"
  value={formData.type}
  onChange={(e) =>
    setFormData({
      ...formData,
      type: e.target.value,
    })
  }
>
  <option value="boolean">Boolean</option>
  <option value="string">String</option>
  <option value="number">Number</option>
</select>
</select>



            <div className="flex gap-2">

              <button
                onClick={handleCreate}
                className="bg-green-600 px-4 py-2 rounded"
              >
                Save
              </button>


              <button
                onClick={()=>setShowModal(false)}
                className="bg-slate-700 px-4 py-2 rounded"
              >
                Cancel
              </button>

            </div>


          </div>

        </div>

      )}

      {editingFlag && (
  <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

    <div className="bg-[#111827] text-white w-[420px] rounded-2xl shadow-xl p-6 border border-gray-700">

      <h2 className="text-2xl font-bold mb-6 text-green-400">
        Edit Feature Flag
      </h2>

      <label className="block text-sm mb-2 text-gray-300">
        Feature Name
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
        Key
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
        Description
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
          Enable Feature
        </span>

      </div>


      <div className="flex justify-end gap-3">

        <button
          className="px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
          onClick={() => setEditingFlag(null)}
        >
          Cancel
        </button>


        <button
          className="px-5 py-2 rounded-lg bg-green-500 text-black font-semibold hover:bg-green-400"
          onClick={saveEdit}
        >
          Save
        </button>

      </div>

    </div>

  </div>
)}

    </div>

  );
}