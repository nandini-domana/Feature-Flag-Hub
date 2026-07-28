import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import {
  getAuditLogs,
  deleteAuditLog,
} from "../api/auditLogs";


export default function AuditLogs() {

  const [logs, setLogs] = useState<any[]>([]);

const [search, setSearch] = useState("");


  async function loadLogs() {
    const data = await getAuditLogs();
    setLogs(data);
  }

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-green-400 mb-6">
        Audit Logs
      </h1>

      <div className="flex justify-between items-center mb-5">

  <input
    type="text"
    placeholder="Search logs..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 w-80"
  />

</div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
    <p className="text-slate-400">Total Logs</p>
    <h2 className="text-3xl font-bold text-green-400 mt-2">
      {logs.length}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
    <p className="text-slate-400">Latest Activity</p>
    <h2 className="text-lg font-semibold mt-2">
      {logs.length > 0 ? logs[logs.length - 1].action : "No Logs"}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
    <p className="text-slate-400">Status</p>
    <h2 className="text-green-400 text-xl font-bold mt-2">
      Active
    </h2>
  </div>

</div>

      <div className="bg-slate-900 rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800">

            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Action</th>
              <th className="p-3 text-left">Time</th>
              <th className="p-3 text-left">Actions</th>
            </tr>

          </thead>

          <tbody>

{logs
  .filter((log) =>
    log.action.toLowerCase().includes(search.toLowerCase())
  )
  .map((log) => (
              <tr
                key={log.id}
                className="border-t border-slate-800"
              >

                <td className="p-3">{log.id}</td>

<td className="p-3">

  <span
    className={`px-3 py-1 rounded-full text-sm font-medium ${
      log.action.toLowerCase().includes("create")
        ? "bg-green-600"
        : log.action.toLowerCase().includes("delete")
        ? "bg-red-600"
        : log.action.toLowerCase().includes("update")
        ? "bg-yellow-600"
        : "bg-blue-600"
    }`}
  >
    {log.action}
  </span>

</td>
                <td className="p-3">{log.time}</td>

                <td className="p-3">

                  <button
                    onClick={async () => {
                      await deleteAuditLog(log.id);
                      loadLogs();
                    }}
                    className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
                  >
                    <Trash2 size={16} />
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}