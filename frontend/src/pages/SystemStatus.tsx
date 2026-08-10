import { useEffect, useState } from "react";
import { getSystemStatus } from "../api/systemStatus";
import { useTranslation } from "react-i18next";

export default function SystemStatus() {
  const { t } = useTranslation();

  const [status, setStatus] = useState<any>(null);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const loadStatus = async () => {
    try {
      const data = await getSystemStatus();

      setStatus(data);

      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Failed to load system status:", error);

      setStatus(null);
    }
  };

  useEffect(() => {
    loadStatus();

    const interval = setInterval(loadStatus, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!status) {
    return (
      <div className="text-slate-400">
        {t("Loading...")}
      </div>
    );
  }

  const services = [
    {
      name: t("API Server"),
      status: status.api,
      icon: "🌐",
    },
    {
      name: t("Database"),
      status: status.database,
      icon: "🗄️",
    },
  ];

  const statistics = status.statistics || {};

  const onlineServices = services.filter(
    (service) => service.status === "healthy"
  ).length;

  const totalServices = services.length;

  const health =
    totalServices === 0
      ? 0
      : Math.round((onlineServices / totalServices) * 100);

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-3xl font-bold">
            🖥️ {t("System Status")}
          </h1>

          <p className="text-slate-400 mt-1">
            {t("Real-time monitoring of all backend services")}
          </p>
        </div>

        <div className="flex items-center gap-3">

          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

          <p className="text-green-400 font-semibold">
            {t("LIVE")}
          </p>

        </div>

      </div>


      {/* HEALTH SUMMARY */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
          <p className="text-slate-400 text-sm">
            {t("Overall Health")}
          </p>

          <h2 className="text-2xl font-bold text-green-400">
            {health}%
          </h2>
        </div>


        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
          <p className="text-slate-400 text-sm">
            {t("Feature Flags")}
          </p>

          <h2 className="text-2xl font-bold">
            {statistics.total_flags ?? 0}
          </h2>
        </div>


        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
          <p className="text-slate-400 text-sm">
            {t("Environments")}
          </p>

          <h2 className="text-2xl font-bold text-emerald-400">
            {statistics.total_environments ?? 0}
          </h2>
        </div>


        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
          <p className="text-slate-400 text-sm">
            {t("Users")}
          </p>

          <h2 className="text-2xl font-bold text-yellow-400">
            {statistics.total_users ?? 0}
          </h2>
        </div>

      </div>


      {/* SERVICES */}

      <div className="grid md:grid-cols-2 gap-4">

        {services.map((service) => {

          const healthy = service.status === "healthy";

          return (
            <div
              key={service.name}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300"
            >

              <div className="flex justify-between items-center">

                <div className="flex items-center gap-3">

                  <span className="text-2xl">
                    {service.icon}
                  </span>

                  <div>

                    <h2 className="font-semibold text-lg">
                      {service.name}
                    </h2>

                    <p className="text-xs text-slate-500">
                      {t("Status")}
                    </p>

                  </div>

                </div>


                <div className="flex flex-col items-center">

                  <div
                    className={`w-4 h-4 rounded-full ${
                      healthy
                        ? "bg-green-500 animate-pulse"
                        : "bg-red-500"
                    }`}
                  />

                  <p className="text-xs text-slate-500 mt-2">
                    {healthy
                      ? t("Healthy")
                      : t("Offline")}
                  </p>

                </div>

              </div>


              <span
                className={`inline-block mt-4 px-3 py-1 rounded-full text-xs font-semibold ${
                  healthy
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {healthy
                  ? t("Healthy")
                  : t("Offline")}
              </span>

            </div>
          );
        })}

      </div>


      {/* DATABASE STATISTICS */}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <h2 className="text-xl font-bold text-green-400">
          {t("System Statistics")}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6">

          <div>
            <p className="text-slate-500 text-sm">
              {t("Total Flags")}
            </p>

            <p className="text-2xl font-bold">
              {statistics.total_flags ?? 0}
            </p>
          </div>


          <div>
            <p className="text-slate-500 text-sm">
              {t("Enabled Flags")}
            </p>

            <p className="text-2xl font-bold text-emerald-400">
              {statistics.enabled_flags ?? 0}
            </p>
          </div>


          <div>
            <p className="text-slate-500 text-sm">
              {t("Audit Logs")}
            </p>

            <p className="text-2xl font-bold">
              {statistics.total_audit_logs ?? 0}
            </p>
          </div>


          <div>
            <p className="text-slate-500 text-sm">
              {t("Users")}
            </p>

            <p className="text-2xl font-bold">
              {statistics.total_users ?? 0}
            </p>
          </div>

        </div>

      </div>


      {/* LAST UPDATED */}

      <div className="text-right text-xs text-slate-500">
        {t("Last Updated")}: {lastUpdated}
      </div>

    </div>
  );
}