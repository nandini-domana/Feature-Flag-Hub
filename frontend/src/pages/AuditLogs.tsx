import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import {
  getAuditLogs,
  deleteAuditLog,
} from "../api/auditLogs";
import { useTranslation } from "react-i18next";


export default function AuditLogs() {

  const [logs, setLogs] = useState<any[]>([]);

const [search, setSearch] = useState("");
const { t } = useTranslation();
const [selectedLog, setSelectedLog] = useState<any | null>(null);
const [showModal, setShowModal] = useState(false);
const [actorFilter,setActorFilter] = useState("");
const [actionFilter,setActionFilter] = useState("");
const [dateFilter,setDateFilter] = useState("");
const [currentPage,setCurrentPage] = useState(1);
const [environmentFilter,setEnvironmentFilter] = useState("");
const formatJSON = (data:any) => {

  try {

    if(!data || data === "{}"){
      return "No Data";
    }

    return JSON.stringify(
      JSON.parse(data),
      null,
      2
    );

  } catch(error){

    return data;

  }

};

const logsPerPage = 5;

  async function loadLogs() {
    const data = await getAuditLogs();
    setLogs(data);
  }

  useEffect(() => {
    loadLogs();
  }, []);

  useEffect(() => {
  setCurrentPage(1);
}, [
  search,
  actorFilter,
  actionFilter,
  environmentFilter,
  dateFilter,
]);

  const filteredLogs = logs.filter((log)=>{

return (

(log.flag_key?.toLowerCase().includes(search.toLowerCase()) ||
 log.actor?.toLowerCase().includes(search.toLowerCase()) ||
 log.action_type?.toLowerCase().includes(search.toLowerCase()))

&&

(actorFilter === "" || log.actor === actorFilter)

&&

(actionFilter === "" || 
log.action_type === actionFilter)

&&

(environmentFilter === "" ||
log.environment === environmentFilter)

&&

(dateFilter === "" ||
new Date(log.created_at)
.toISOString()
.startsWith(dateFilter))

);

});



const indexOfLastLog = currentPage * logsPerPage;

const indexOfFirstLog = indexOfLastLog - logsPerPage;


const currentLogs = filteredLogs.slice(
  indexOfFirstLog,
  indexOfLastLog
);


const totalPages = Math.ceil(
  filteredLogs.length / logsPerPage
);

const latestLog =
  logs.length > 0
    ? [...logs].sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      )[0]
    : null;

    const createCount = logs.filter(
  log => log.action_type === "CREATE"
).length;

const updateCount = logs.filter(
  log => log.action_type === "UPDATE"
).length;

const deleteCount = logs.filter(
  log => log.action_type === "DELETE"
).length;



const exportCSV = () => {
  const headers = [
    "Timestamp",
    "Actor",
    "Flag",
    "Environment",
    "Action",
  ];

  const escapeCSV = (value: any) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  const rows = logs.map((log) => [
    log.created_at,
    log.actor,
    log.flag_key,
    log.environment,
    log.action_type,
  ]);

  const csv = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) =>
      row.map(escapeCSV).join(",")
    ),
  ].join("\n");

  const blob = new Blob(
    [csv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `audit_logs_${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(url);
};




  return (
    <div className="max-w-6xl mx-auto p-6">

      <div className="flex items-center justify-between mb-8">

  <div>

    <h1 className="text-4xl font-bold text-white">
      {t("Audit Logs")}
    </h1>

    <p className="text-slate-400 mt-2">
      {t("Track every feature flag activity across all environments.")}
    </p>

  </div>

  <div className="flex gap-3">

    <button
      onClick={loadLogs}
      className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
    >
      🔄 {t("Refresh")}
    </button>

    <button
      onClick={exportCSV}
className="px-2 py-1 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold shadow-xl shadow-emerald-500/30 transition-all duration-300"
>
      📥 {t("Export CSV")}
    </button>

  </div>

</div>

      <div className="flex justify-between items-center mb-5">

  <input
    type="text"
    placeholder="Search logs..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 w-80"
  />


<button
onClick={()=>{
setSearch("");
setActorFilter("");
setActionFilter("");
setEnvironmentFilter("");
setDateFilter("");
}}
className="bg-red-600 px-4 py-2 rounded-lg"
>
{t("Clear Filters")}
</button>

</div>

<div className="flex gap-4 mb-6">

  <select
value={actorFilter}
onChange={(e)=>setActorFilter(e.target.value)}
className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2"
>

<option value="">
{t("All Actors")}
</option>

{[...new Set(logs.map(log=>log.actor))]
.map(actor=>(
<option key={actor}>
{actor}
</option>
))}

</select>

  <select
value={actionFilter}
onChange={(e)=>setActionFilter(e.target.value)}
className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2"
>

<option value="">
{t("All Actions")}
</option>

{[...new Set(logs.map(log=>log.action_type))]
.map(action=>(
<option key={action}>
{action}
</option>
))}

</select>

<select
value={environmentFilter}
onChange={(e)=>setEnvironmentFilter(e.target.value)}
className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2"
>

<option value="">
{t("All Environments")}
</option>

{[...new Set(logs.map(log=>log.environment))]
.map(env=>(
<option key={env}>
{env}
</option>
))}

</select>


  <input
type="date"
value={dateFilter}
onChange={(e)=>setDateFilter(e.target.value)}
className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2"
/>

</div>

<div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">

  <div className="group bg-slate-900 border border-slate-800 rounded-xl p-4
  hover:border-emerald-500/60
  hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]
  transition-all duration-300">
    <p className="text-slate-400">{t("Total Logs")}</p>
    <h2 className="text-3xl font-bold text-green-400 mt-2">
      {logs.length}
    </h2>
  </div>

<div className="group bg-slate-900 border border-slate-800 rounded-xl p-4
  hover:border-emerald-500/60
  hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]
  transition-all duration-300">
    <p className="text-slate-400">{t("Latest Activity")}</p>
    <h2 className="text-sm font-medium mt-2 text-slate-300 break-words">
  {latestLog ? (
  <div>
    <p>
      {latestLog.action_type} - {latestLog.flag_key}
    </p>

    <p className="text-xs text-slate-500 mt-1">
      {new Date(latestLog.created_at).toLocaleString()}
    </p>
  </div>
) : (
  t("No Logs")
)}
</h2>
  </div>

  <div className="group bg-slate-900 border border-slate-800 rounded-xl p-4
  hover:border-emerald-500/60
  hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]
  transition-all duration-300">
<p className="text-slate-400">
{t("CREATE Actions")}
</p>

<h2 className="text-3xl font-bold text-green-400 mt-2">
{
logs.filter(
(log)=>log.action_type==="CREATE"
).length
}
</h2>

</div>

<div className="group bg-slate-900 border border-slate-800 rounded-xl p-4
  hover:border-emerald-500/60
  hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]
  transition-all duration-300">

<p className="text-slate-400">
{t("DELETE Actions")}
</p>

<h2 className="text-3xl font-bold text-red-400 mt-2">
{
logs.filter(
(log)=>log.action_type==="DELETE"
).length
}
</h2>

</div>

</div>

      <div className="bg-slate-900 rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800">
  <tr>
    <th className="p-3 text-left">{t("Timestamp")}</th>
    <th className="p-3 text-left">{t("Actor")}</th>
    <th className="p-3 text-left">{t("Flag")}</th>
    <th className="p-3 text-left">{t("Environment")}</th>
    <th className="p-3 text-left">{t("Action")}</th>
    <th className="p-3 text-left">{t("Diff")}</th>
    <th className="p-3 text-left">{t("Delete")}</th>
  </tr>
</thead>

          <tbody>

{currentLogs.map((log, index)=>(
  <tr
  key={log.id}
  style={{
  animationDelay: `${index * 80}ms`,
}}
  className="
    border-t border-slate-800
    hover:bg-slate-800/60
    hover:shadow-[inset_4px_0_0_#22c55e]
    transition-all duration-300
    animate-[fadeUp_.5s_ease_both]
  "
>
    <td className="p-3">
      {new Date(log.created_at).toLocaleString()}
    </td>

    <td className="p-3">
      {log.actor}
    </td>

    <td className="p-3">
      {log.flag_key}
    </td>

    <td className="p-3">
      {log.environment}
    </td>

    <td className="p-3">

<div className="flex items-center gap-3">

<div
className={`w-3 h-3 rounded-full ${
log.action_type==="CREATE"
?"bg-green-500"
:log.action_type==="UPDATE"
?"bg-blue-500"
:log.action_type==="DELETE"
?"bg-red-500"
:"bg-yellow-500"
}`}
/>

<span
className={`px-3 py-1 rounded-full text-xs font-semibold ${
log.action_type==="CREATE"
?"bg-green-500/20 text-green-400"
:log.action_type==="UPDATE"
?"bg-blue-500/20 text-blue-400"
:log.action_type==="DELETE"
?"bg-red-500/20 text-red-400"
:"bg-yellow-500/20 text-yellow-400"
}`}
>
{log.action_type}
</span>

</div>

</td>

    <td className="p-3">
      <button
  onClick={() => {
    setSelectedLog(log);
    setShowModal(true);
  }}
  className="px-3 py-2 rounded-lg border border-green-500 text-green-400 hover:bg-green-500 hover:text-black transition"
>
  {t("View Diff")}
</button>
    </td>

    <td className="p-3">
      <button
  onClick={async()=>{

const confirmDelete =
window.confirm(
"Are you sure you want to delete this audit log?"
);

if(confirmDelete){

 await deleteAuditLog(log.id);
 loadLogs();

}

}}
  className="p-0 border-none bg-transparent"
>
  <Trash2
    size={18}
    className="text-slate-400 hover:text-red-500 transition cursor-pointer"
  />
</button>
    </td>
  </tr>
))}

          </tbody>

        </table>

      </div>

      {showModal && selectedLog && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
<div className="bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl w-[850px] max-h-[85vh] overflow-y-auto p-8">
      <h2 className="text-2xl font-bold text-green-400 mb-4">
  {t("Audit Diff")}
</h2>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <h3 className="text-lg font-bold text-green-400 mb-3">{t("Before")}</h3>

<pre className="bg-slate-950 border border-slate-700 rounded-xl p-4 overflow-auto text-sm text-green-300">
{formatJSON(selectedLog.before)}
          </pre>
        </div>
        <div className="mb-5 text-slate-300">

<p>
<b>{t("Actor")}:"</b> {selectedLog.actor}
</p>

<p>
<b>{t("Action")}:</b> {selectedLog.action_type}
</p>

<p>
<b>{t("Environment")}:</b> {selectedLog.environment}
</p>

</div>

        <div>
          <h3 className="text-lg font-bold text-green-400 mb-3">{t("After")}</h3>

<pre className="bg-slate-950 border border-slate-700 rounded-xl p-4 overflow-auto text-sm text-green-300">
{formatJSON(selectedLog.after)}
          </pre>
        </div>

      </div>

      <div className="mt-5 text-right">

        <button
          onClick={() => setShowModal(false)}
          className="px-6 py-2 rounded-xl bg-slate-700 hover:bg-red-600 transition-all duration-300"
        >
          {t("Close")}
        </button>

      </div>

    </div>
  </div>
)}

<div className="flex justify-center gap-3 mt-6">

<button
disabled={currentPage===1}
onClick={()=>{
setCurrentPage(currentPage-1)
}}
className="bg-slate-700 px-4 py-2 rounded"
>
{t("Previous")}
</button>


<span className="px-4 py-2">
{t("Page")} {currentPage} {t("of ")}{totalPages}
</span>


<button
disabled={currentPage===totalPages}
onClick={()=>{
setCurrentPage(currentPage+1)
}}
className="bg-green-600 px-4 py-2 rounded"
>
{t("Next")}
</button>

</div>

    </div>
  );
}