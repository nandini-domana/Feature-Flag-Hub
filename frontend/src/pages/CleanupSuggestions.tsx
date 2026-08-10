import { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";

export default function CleanupSuggestions() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const { t } = useTranslation();
  const [tableLoaded,setTableLoaded] = useState(false);
  const chartData = [
  {
    name: t("Rolled Out"),
    value: candidates.filter(
      c => c.status_type === "ROLLED_OUT"
    ).length,
  },
  {
    name: t("Disabled"),
    value: candidates.filter(
      c => c.status_type === "DISABLED"
    ).length,
  },
  {
    name: t("Reviewed"),
    value: candidates.filter(
      c => c.reviewed
    ).length,
  },
];

const COLORS = [
  "#22c55e",
  "#ef4444",
  "#facc15",
];

  async function loadData() {
  const res = await axios.get("http://127.0.0.1:8000/cleanup/");
  setCandidates(res.data);

  setTimeout(() => {
    setTableLoaded(true);
  }, 100);
}

  useEffect(() => {
    loadData();
  }, []);

  async function markReviewed(id: number) {
    await axios.patch(`http://127.0.0.1:8000/cleanup/${id}/review`);
    loadData();
  }

  return (
    <div className="max-w-7xl mx-auto p-6">

      <div className="flex items-center justify-between mb-8">

  <div>

    <h1 className="text-3xl font-bold">
      🧹 {t("Cleanup Suggestions")}
    </h1>

    <p className="text-slate-400 mt-1">
      {t("Review and remove stale feature flags across environments.")}
    </p>

  </div>

</div>


      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">

  <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-5">
    <p className="text-sm opacity-80">{t("Total Candidates")}</p>
    <h2 className="text-4xl font-bold mt-2">
      {candidates.length}
    </h2>
  </div>

  <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-5">
    <p className="text-sm opacity-80">{t("Rolled Out")}</p>
    <h2 className="text-4xl font-bold mt-2">
      {
        candidates.filter(
          c => c.status_type === "ROLLED_OUT"
        ).length
      }
    </h2>
  </div>

  <div className="bg-gradient-to-r from-red-600 to-pink-500 rounded-2xl p-5">
    <p className="text-sm opacity-80">{t("Disabled")}</p>
    <h2 className="text-4xl font-bold mt-2">
      {
        candidates.filter(
          c => c.status_type === "DISABLED"
        ).length
      }
    </h2>
  </div>

  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-5">
    <p className="text-sm opacity-80">{t("Reviewed")}</p>
    <h2 className="text-4xl font-bold mt-2">
      {
        candidates.filter(
          c => c.reviewed
        ).length
      }
    </h2>
  </div>

</div>




<div className="bg-slate-900 rounded-2xl p-6 mb-8">

<h2 className="text-xl font-bold text-red-400 mb-5">
🔥 {t("Top High Risk Flags")}
</h2>

<div className="space-y-4">

{candidates
.sort((a,b)=>b.days_in_state-a.days_in_state)
.slice(0,5)
.map((item,index)=>(

<div
key={item.id}
className="flex justify-between items-center bg-slate-800 rounded-xl p-4 hover:border hover:border-red-500 transition"
>

<div>

<h3 className="font-semibold">
#{index+1} {item.flag_key}
</h3>

<p className="text-slate-400 text-sm">
{item.environment}
</p>

</div>

<div className="text-right">

<div className="text-right">

  <p
    className={`font-bold ${
      item.days_in_state > 60
        ? "text-red-400"
        : item.days_in_state > 30
        ? "text-yellow-400"
        : "text-green-400"
    }`}
  >
    {item.days_in_state} {t("Days")}
  </p>

  <span
    className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
      item.days_in_state > 60
        ? "bg-red-500/20 text-red-400"
        : item.days_in_state > 30
        ? "bg-yellow-500/20 text-yellow-400"
        : "bg-green-500/20 text-green-400"
    }`}
  >
    {item.days_in_state > 60
      ? t("High Risk")
      : item.days_in_state > 30
      ? t("Medium Risk")
      : t("Low Risk")}
  </span>

</div>

</div>

</div>

))}

</div>

</div>

<div className="bg-slate-900 rounded-2xl p-6 mb-8">

<h2 className="text-xl font-bold text-green-400 mb-5">
🤖 {t("AI Smart Recommendations")}
</h2>

<div className="space-y-4">

{candidates.slice(0,5).map((item)=>(

<div
key={item.id}
className="bg-slate-900 border border-slate-700 rounded-2xl p-5 flex justify-between items-center hover:border-green-500 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
>

<div>

<div className="flex items-center gap-3">

  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-xl">
    🤖
  </div>

  <div>

    <h3 className="font-semibold text-lg">
      {item.flag_key}
    </h3>

    <p className="text-xs text-slate-500">
      {item.environment}
    </p>

  </div>

</div>

<p className="text-slate-400 text-sm">

{item.days_in_state > 60
? "High priority • Remove or archive this feature flag."
: item.days_in_state > 30
? "Medium priority • Review feature usage."
: "Low priority • No immediate action required."}

</p>

</div>

<span
className={`px-3 py-1 rounded-full text-sm font-bold ${
item.days_in_state > 60
? "bg-red-600"
: item.days_in_state > 30
? "bg-yellow-500 text-black"
: "bg-green-600"
}`}
>

{item.days_in_state > 60
? "HIGH"
: item.days_in_state > 30
? "MEDIUM"
: "LOW"}

</span>

</div>

))}

</div>

</div>

<div className="grid md:grid-cols-3 gap-5 mb-8">

<div className="bg-red-600 rounded-2xl p-5">
  <h2 className="text-lg font-bold">🔴 {t("High Priority")}</h2>

  <p className="text-5xl font-bold mt-3">
    {
      candidates.filter(c => c.days_in_state > 60).length
    }
  </p>

  <p className="mt-2 text-sm opacity-80">
    {t("Immediate cleanup required")}
  </p>
</div>

<div className="bg-yellow-500 text-black rounded-2xl p-5">
  <h2 className="text-lg font-bold">🟡 {t("Medium Priority")}</h2>

  <p className="text-5xl font-bold mt-3">
    {
      candidates.filter(c => c.days_in_state > 30 && c.days_in_state <= 60).length
    }
  </p>

  <p className="mt-2 text-sm">
    {t("Review soon")}
  </p>
</div>

<div className="bg-green-600 rounded-2xl p-5">
  <h2 className="text-lg font-bold">🟢 {t("Low Priority")}</h2>

  <p className="text-5xl font-bold mt-3">
    {
      candidates.filter(c => c.days_in_state <= 30).length
    }
  </p>

  <p className="mt-2 text-sm opacity-80">
    {t("Healthy flags")}
  </p>
</div>

</div>

<input
  type="text"
  placeholder="Search Feature Flag..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="w-full mb-6 bg-slate-900 border border-slate-700 rounded-xl px-5 py-3"
/>

<div className="bg-slate-900 rounded-2xl p-6 mb-8">

<h2 className="text-xl font-bold mb-5">
{t("Cleanup Overview")}
</h2>

<ResponsiveContainer
width="100%"
height={300}
>

<PieChart>

<Pie
data={chartData}
cx="50%"
cy="50%"
outerRadius={110}
dataKey="value"
label
>

{chartData.map((entry,index)=>(
<Cell
key={index}
fill={COLORS[index]}
/>
))}

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</div>

<div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">

  {/* Table Header */}
  <div className="p-6 border-b border-slate-800">
    <h2 className="text-xl font-bold text-white">
      {t("Cleanup Candidates")}
    </h2>

    <p className="text-slate-400 text-sm mt-1">
      {t("Feature flags that may require review or cleanup.")}
    </p>
  </div>

  {/* Fixed Table */}
  <div className="overflow-x-auto">
  <table className="w-full min-w-[900px] table-fixed">

    <colgroup>
  <col className="w-[22%]" />
  <col className="w-[15%]" />
  <col className="w-[15%]" />
  <col className="w-[14%]" />
  <col className="w-[18%]" />
  <col className="w-[16%]" />
</colgroup>

    <thead className="bg-slate-800/80">
      <tr>

        <th className="p-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {t("Feature Flag")}
        </th>

        <th className="p-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {t("Environment")}
        </th>

        <th className="p-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {t("State")}
        </th>

        <th className="p-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {t("Age")}
        </th>

        <th className="p-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {t("Last Evaluated")}
        </th>

        <th className="p-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {t("Review Status")}
        </th>



      </tr>
    </thead>

    <tbody>
  {candidates
    .filter((item) =>
      (item.flag_key ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .map((item, index) => {

      return (
        <tr
          key={item.id}
          className={`
            border-t border-slate-800
            transition-all duration-500
            ease-out
            hover:bg-slate-800/50
            hover:shadow-[inset_4px_0_0_rgba(34,197,94,0.7)]
            group
            ${tableLoaded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3"
            }
          `}
          style={{
            transitionDelay: `${index * 80}ms`,
          }}
        >

              {/* Feature Flag */}
              <td className="p-4 overflow-hidden">

                <div className="flex items-center gap-3 min-w-0">

                  <div
  className="
    flex-shrink-0
    w-9 h-9
    rounded-xl
    bg-emerald-500/10
    border border-emerald-500/20
    flex items-center justify-center
    text-emerald-400
    transition-all duration-300
    group-hover:scale-110
    group-hover:rotate-3
    group-hover:bg-emerald-500/20
    group-hover:shadow-lg
    group-hover:shadow-emerald-500/20
  "
>
  🚩
</div>

                  <div className="min-w-0">

                    <div
  className="
    font-semibold
    text-white
    truncate
    transition-colors duration-300
    group-hover:text-emerald-400
  "
>
  {item.flag_key}
</div>

                    <div className="text-xs text-slate-500 mt-1">
                      ID #{item.id}
                    </div>

                  </div>

                </div>

              </td>


              {/* Environment */}
              <td className="p-4 overflow-hidden">

                <span
  className="
    inline-flex
    max-w-full
    items-center
    gap-2
    px-3 py-1.5
    rounded-lg
    bg-slate-800
    border border-slate-700
    text-slate-300
    text-sm
    transition-all duration-300
    group-hover:border-emerald-500/30
    group-hover:bg-slate-700
  "
>
  <span
    className="
      flex-shrink-0
      w-2 h-2
      rounded-full
      bg-emerald-400
      animate-pulse
    "
  />

  <span className="truncate">
    {item.environment}
  </span>
</span>

              </td>


              {/* State */}
              <td className="p-4 overflow-hidden">

                <span
                  className={`inline-flex max-w-full items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
                    item.status_type === "ROLLED_OUT"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >

                  <span className="truncate">
                    {item.status_type === "ROLLED_OUT"
                      ? `🚀 ${t("Rolled Out")}`
                      : `⛔ ${t("Disabled")}`}
                  </span>

                </span>

              </td>


              {/* Age */}
              <td className="p-4">

                <div className="text-xs text-slate-400 mb-2">
                  {item.days_in_state} {t("days")}
                </div>

                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">

                  <div
  className={`
    h-full
    rounded-full
    transition-all
    duration-1000
    ease-out
    ${
      item.days_in_state > 60
        ? "bg-gradient-to-r from-red-600 to-red-400"
        : item.days_in_state > 30
        ? "bg-gradient-to-r from-yellow-600 to-yellow-400"
        : "bg-gradient-to-r from-emerald-600 to-green-400"
    }
  `}
  style={{
    width: tableLoaded
      ? `${Math.min(item.days_in_state, 100)}%`
      : "0%",
    transitionDelay: `${index * 100 + 200}ms`,
  }}
/>

                </div>

              </td>


              {/* Last Evaluated */}
              <td className="p-4 overflow-hidden">

                <div className="text-sm text-slate-300 truncate">
                  {item.last_evaluated
                    ? new Date(item.last_evaluated).toLocaleDateString()
                    : "—"}
                </div>

                <div className="text-xs text-slate-500 mt-1 truncate">
                  {item.last_evaluated
                    ? new Date(item.last_evaluated).toLocaleTimeString()
                    : ""}
                </div>

              </td>


              {/* Review Status */}
              


              {/* Action */}
              <td className="px-3 py-4 text-center">

  {item.reviewed ? (

    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold whitespace-nowrap">
      ✓ {t("Reviewed")}
    </span>

  ) : (

    <button
  onClick={() => markReviewed(item.id)}
  className="
    px-4 py-2
    rounded-lg
    bg-gradient-to-r
    from-emerald-500
    to-green-600
    text-white
    text-xs
    font-semibold
    shadow-lg
    shadow-emerald-500/10
    transition-all
    duration-300
    hover:-translate-y-1
    hover:scale-105
    hover:shadow-xl
    hover:shadow-emerald-500/30
    active:scale-95
  "
>
  ✓ {t("Review")}
</button>

  )}

</td>

            </tr>
          );
        })}

    </tbody>

  </table>
  </div>

</div>

    </div>
  );
}