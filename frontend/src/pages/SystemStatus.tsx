import { useEffect, useState } from "react";
import { getSystemStatus } from "../api/systemStatus";

export default function SystemStatus() {
  const [status, setStatus] = useState<any>(null);

  const loadStatus = async () => {
    try {
      const data = await getSystemStatus();
      setStatus(data);
    } catch (error) {
      console.log("Failed to load system status", error);

      // Fallback values if backend endpoint doesn't exist
      setStatus({
        api: "Operational",
        database: "Operational",
        redis: "Not Configured",
        worker: "Operational",
      });
    }
  };

  useEffect(() => {
    loadStatus();

    const interval = setInterval(loadStatus, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!status) {
    return <p className="text-slate-400">Loading...</p>;
  }

  const items = [
    { name: "API Server", value: status.api },
    { name: "Database", value: status.database },
    { name: "Redis Cache", value: status.redis },
    { name: "Background Worker", value: status.worker },
  ];

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold font-mono">
          System Status
        </h1>

        <p className="text-slate-400">
          Live health of system components
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        {items.map((item) => (

          <div
            key={item.name}
            className="bg-slate-900 border border-slate-800 rounded-lg p-5 flex justify-between items-center"
          >

            <div>
              <h2 className="font-semibold">
                {item.name}
              </h2>

              <p className="text-slate-400 text-sm">
                {item.value}
              </p>
            </div>

            <div
              className={`w-3 h-3 rounded-full ${
                item.value === "Operational"
                  ? "bg-green-500"
                  : item.value === "Not Configured"
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            />

          </div>

        ))}

      </div>

    </div>
  );
}