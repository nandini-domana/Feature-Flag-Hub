import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  getOverrides,
  createOverride,
  deleteOverride,
} from "../api/overrides";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";



interface Override {
  id:number;
  environment:string;
  enabled:boolean;
}


export default function EnvironmentOverrides(){

  const [overrides,setOverrides] = useState<Override[]>([]);
  const [loading,setLoading] = useState(true);

  const [showModal,setShowModal] = useState(false);

  const { t } = useTranslation();

  const [formData,setFormData] = useState({
    environment:"",
    enabled:false
  });

const { flagId } = useParams();

const navigate = useNavigate();


  const loadOverrides = async()=>{

    try{

      const data = await getOverrides(Number(flagId));

      setOverrides(data);

    }catch(error){

      console.log(
        "Failed to load overrides",
        error
      );

    }finally{

      setLoading(false);

    }

  };



  useEffect(()=>{

    loadOverrides();

  },[]);




  const handleCreate = async()=>{

    try{

      await createOverride(
        Number(flagId),
        formData
      );


      setShowModal(false);


      setFormData({
        environment:"",
        enabled:false
      });


      loadOverrides();


    }catch(error){

      console.log(
        "Create failed",
        error
      );

    }

  };




  const handleDelete = async(id:number)=>{


    const confirmDelete =
      window.confirm(
        "Delete this override?"
      );


    if(!confirmDelete)
      return;


    try{

      await deleteOverride(id);

      loadOverrides();


    }catch(error){

      console.log(
        "Delete failed",
        error
      );

    }

  };




return(

<div className="space-y-6">


<button
  onClick={() => navigate(`/flags/${flagId}`)}
  className="mb-6 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-white transition"
>
  {t("← Back to Flag Details")}
</button>

{/* Header */}

<div className="flex justify-between items-center">


<div>

<h1 className="text-3xl font-bold font-mono">
{t("Environment Overrides")}
</h1>


<p className="text-slate-400">
{t("Manage feature flag values per environment")}
</p>

</div>



<button
onClick={()=>setShowModal(true)}
className="flex items-center gap-2 bg-green-600 px-4 py-2 rounded"
>

<Plus size={18}/>

{t("Add Override")}

</button>


</div>





{/* Table */}

<div className="border border-slate-800 rounded">


{loading ? (

<p className="p-5">
{t("Loading...")}
</p>


):(


<table className="w-full">


<thead className="bg-slate-900">

<tr>

<th className="p-3 text-left">
{t("Environment")}
</th>


<th className="p-3 text-left">
{t("Status")}
</th>


<th className="p-3 text-left">
{t("Actions")}
</th>


</tr>

</thead>




<tbody>


{overrides.map((item)=>(


<tr
key={item.id}
className="border-t border-slate-800"
>


<td className="p-3">
{item.environment}
</td>


<td className="p-3">

<span
className={
item.enabled
?
"bg-green-600 px-3 py-1 rounded"
:
"bg-slate-700 px-3 py-1 rounded"
}
>

{item.enabled ? t("ON"):t("OFF")}

</span>

</td>



<td className="p-3">

<button
onClick={()=>handleDelete(item.id)}
className="bg-red-600 px-3 py-1 rounded"
>

<Trash2 size={16}/>

</button>

</td>



</tr>


))}


</tbody>


</table>


)}


</div>






{/* Modal */}


{showModal && (

<div className="fixed inset-0 bg-black/50 flex items-center justify-center">


<div className="bg-slate-900 p-6 rounded w-96">


<h2 className="text-xl font-bold mb-4">
{t("Add Environment Override")}
</h2>



<select

className="w-full mb-3 p-2 bg-slate-800 rounded"

value={formData.environment}

onChange={(e)=>
setFormData({
...formData,
environment:e.target.value
})
}

>


<option value="">
{t("Select Environment")}
</option>


<option value="development">
{t("Development")}
</option>


<option value="testing">
{t("Testing")}
</option>


<option value="production">
{t("Production")}
</option>


</select>




<label className="flex gap-2 mb-4">


<input
type="checkbox"

checked={formData.enabled}

onChange={(e)=>
setFormData({
...formData,
enabled:e.target.checked
})
}

/>


{t("Enable Feature")}

</label>




<div className="flex gap-2">


<button

onClick={handleCreate}

className="bg-green-600 px-4 py-2 rounded"

>

{t("Save")}

</button>



<button

onClick={()=>setShowModal(false)}

className="bg-slate-700 px-4 py-2 rounded"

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