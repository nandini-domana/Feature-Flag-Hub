import { useEffect, useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import {
  getEnvironments,
  createEnvironment,
  updateEnvironment,
  deleteEnvironment,
} from "../api/environments";
import { useTranslation } from "react-i18next";


interface Environment {
  id:number;
  name:string;
  description?:string;
  color?: string;
  total_flags?: number;
  enabled_flags?: number;
  created_at?: string;
}


export default function Environments(){

  const [environments,setEnvironments] = useState<Environment[]>([]);
  const [loading,setLoading] = useState(true);

  const [showModal,setShowModal] = useState(false);

  const [search,setSearch] = useState("");
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
  name: "",
  slug: "",
  description: "",
  color: "#22c55e"
});

  const loadEnvironments = async()=>{

    try{

      const data = await getEnvironments();
      setEnvironments(data);

    }catch(error){

      console.log("Failed to load environments",error);

    }finally{

      setLoading(false);

    }

  };



  useEffect(()=>{

    loadEnvironments();

  },[]);



  const handleCreate = async () => {
  alert("Save clicked");

  try {
    const result = await createEnvironment(formData);

    alert("Environment saved successfully!");

    console.log("Created:", result);

    setShowModal(false);

    setFormData({
      name: "",
      slug: "",
      description: "",
      color: "#22c55e",
    });

    await loadEnvironments();

  } catch (error: any) {
  console.log("Create failed", error);

  if (error.response) {
    console.log(error.response.data);
    alert(JSON.stringify(error.response.data));
  } else {
    alert(error.message);
  }
}
};



  const filtered = environments.filter((env)=>
    env.name.toLowerCase()
    .includes(search.toLowerCase())
  );

const handleDelete = async (id:number)=>{

  const confirmDelete = window.confirm(
    "Delete this environment?"
  );

  if(!confirmDelete) return;


  try{

    await deleteEnvironment(id);
    loadEnvironments();

  }catch(error){

    console.log("Delete failed",error);

  }

};



const handleEdit = async (env:Environment)=>{

  const newName = window.prompt(
    "Enter new environment name",
    env.name
  );


  if(!newName) return;


  try{

    await updateEnvironment(env.id,{
      name:newName,
      description:env.description
    });

    loadEnvironments();


  }catch(error){

    console.log("Update failed",error);

  }

};

return (

<div className="space-y-6">


<div className="flex justify-between items-center">

<div>

<h1 className="text-3xl font-bold font-mono">
{t("Environments")}
</h1>

<p className="text-slate-400">
{t("Manage application environments")}
</p>

</div>


<button
onClick={()=>setShowModal(true)}
className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-black font-semibold px-5 py-3 rounded-lg transition">

<Plus size={18}/>
{t("Create Environment")}

</button>


</div>




<div className="flex items-center gap-2 border border-slate-700 p-2 rounded max-w-md">

<Search size={18}/>

<input
className="bg-transparent outline-none w-full"
placeholder="Search environment..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>


<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

<div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
<p className="text-slate-400 text-sm">{t("Total Environments")}</p>
<h2 className="text-3xl font-bold text-green-400">
{environments.length}
</h2>
</div>

<div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
<p className="text-slate-400 text-sm">{t("Total Flags")}</p>
<h2 className="text-3xl font-bold">
{environments.reduce((sum,e)=>sum+(e.total_flags??0),0)}
</h2>
</div>

<div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
<p className="text-slate-400 text-sm">{t("Enabled Flags")}</p>
<h2 className="text-3xl font-bold text-green-400">
{environments.reduce((sum,e)=>sum+(e.enabled_flags??0),0)}
</h2>
</div>

<div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
<p className="text-slate-400 text-sm">{t("Active Environments")}</p>
<h2 className="text-3xl font-bold text-blue-400">
{
environments.filter(e=>(e.enabled_flags??0)>0).length
}
</h2>
</div>

</div>


<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

{filtered.map((env)=>(

<div
key={env.id}
className="group bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:border-green-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300">
<div
className="h-1"
style={{
background: env.color || "#22c55e"
}}
/>

<div className="p-6">

<div className="flex justify-between items-start">

<div>

<h2 className="text-2xl font-bold">
{env.name}
</h2>

<div className="flex items-center gap-2 mt-2">
  <span
    className="w-3 h-3 rounded-full"
    style={{ backgroundColor: env.color || "#22c55e" }}
  ></span>

  <span className="text-slate-300 text-sm font-medium">
    {env.slug}
  </span>

  <span
className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
(env.enabled_flags ?? 0) > 0
? "bg-green-500/20 text-green-400"
: "bg-yellow-500/20 text-yellow-400"
}`}
>
{(env.enabled_flags ?? 0) > 0
? t("Active")
: t("Idle")}
</span>
</div>

</div>

<div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">

<button
onClick={()=>handleEdit(env)}
className="text-slate-400 hover:text-green-400"
>
<Edit size={18}/>
</button>

<button
onClick={()=>handleDelete(env.id)}
className="text-slate-400 hover:text-red-500"
>
<Trash2 size={18}/>
</button>

</div>

</div>


<div className="grid grid-cols-2 gap-4 mt-6">
  

<div className="bg-slate-800 rounded-lg p-4">

<p className="text-xs text-slate-400">
{t("TOTAL FLAGS")}
</p>

<p className="text-3xl font-bold">
{env.total_flags ?? 0}
</p>

</div>


<div className="bg-slate-800 rounded-lg p-4">

<p className="text-xs text-slate-400">
{t("ENABLED")}
</p>

<p className="text-3xl text-green-400 font-bold">
{env.enabled_flags ?? 0}
</p>



</div>

</div>


<div className="flex justify-between mt-6 text-xs text-slate-500">

<span>
{env.created_at
? new Date(env.created_at).toLocaleDateString()
: t("Just now")}
</span>

<span>

ID: ENV-

{String(env.id).padStart(4,"0")}

</span>

</div>

</div>

</div>

))}

{filtered.length===0 && (

<div className="col-span-full text-center py-20">

<h2 className="text-2xl font-bold text-slate-400">
{t("No environments found")}
</h2>

<p className="text-slate-500 mt-2">
{t("Try another search or create a new environment.")}
</p>

</div>

)}

</div>



{showModal && (

<div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">

<div className="bg-slate-900 border border-slate-700 rounded-2xl w-[420px] p-8 shadow-2xl">

<h2 className="text-3xl font-bold text-green-400 mb-2">
  {t("Create Environment")}
</h2>

<p className="text-slate-400 mb-6">
  {t("Configure a new deployment environment.")}
</p>



<input
className="w-full mb-4 p-3 bg-slate-900 border border-slate-700 rounded-xl outline-none focus:border-green-500"
placeholder="Environment name"
value={formData.name}
onChange={(e)=>
setFormData({
...formData,
name:e.target.value
})
}
/>

<input
className="w-full mb-4 p-3 bg-slate-900 border border-slate-700 rounded-xl outline-none focus:border-green-500"
placeholder="Slug"
value={formData.slug}
onChange={(e)=>
setFormData({
  ...formData,
  slug:e.target.value
})
}
/>

<input
className="w-full mb-4 p-3 bg-slate-900 border border-slate-700 rounded-xl outline-none focus:border-green-500"
placeholder="Description"
value={formData.description}
onChange={(e)=>
setFormData({
...formData,
description:e.target.value
})
}
/>

<div className="mb-4">

  <label className="block text-sm text-slate-400 mb-2">
    {t("Environment Color")}
  </label>

  <input
    type="color"
    value={formData.color}
    onChange={(e)=>
      setFormData({
        ...formData,
        color:e.target.value
      })
    }
    className="w-20 h-10 rounded cursor-pointer bg-slate-800"
  />

  

</div>

<div className="flex justify-end gap-3 mt-6">

<button
onClick={handleCreate}
disabled={!formData.name || !formData.slug}
className={`px-6 py-2 rounded-xl font-semibold ${
!formData.name || !formData.slug
? "bg-slate-700 text-slate-500 cursor-not-allowed"
: "bg-green-500 hover:bg-green-600 text-black"
}`}
>
{t("Save")}
</button>


<button
onClick={()=>setShowModal()}
className="bg-slate-700 hover:bg-slate-600 px-6 py-2 rounded-xl"
>
{t("Cancel")}
</button>


</div>


</div>


</div>

)}


</div>

);

}