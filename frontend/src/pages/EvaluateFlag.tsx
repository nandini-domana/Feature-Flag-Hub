import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { evaluateFlag } from "../api/evaluate";
import { useTranslation } from "react-i18next";


export default function EvaluateFlag(){

const { flagId } = useParams();
const id = Number(flagId);
const [userId,setUserId] = useState("");

const [environment, setEnvironment] = useState("development");
const navigate = useNavigate();

const [result,setResult] = useState<any>(null);

const { t } = useTranslation();

const handleEvaluate = async () => {

  try {

    const data = await evaluateFlag(
      id,
      Number(userId),
      environment
    );

    setResult(data);

  } catch (error) {

    console.log("Evaluation failed", error);

  }

};

return (
  <div className="max-w-4xl mx-auto p-6 space-y-6">

    <button
  onClick={() => navigate(`/flags/${flagId}`)}
  className="mb-6 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-white transition"
>
  {t("← Back to Flag Details")}
</button>

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      

      <h1 className="text-3xl font-bold text-green-400">
        {t("Evaluate Feature Flag")}
      </h1>

      <p className="text-slate-400 mt-2">
        {t("Test whether a feature flag will be enabled for a specific user.")}
      </p>

      <div className="grid md:grid-cols-3 gap-4 mt-8">

        <input
          type="text"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-green-500"
        />

        <select
  value={environment}
  onChange={(e) => setEnvironment(e.target.value)}
  className="bg-slate-800 border border-slate-700 rounded-lg p-3"
>
  <option value="development">{t("Development")}</option>
  <option value="testing">{t("Testing")}</option>
  <option value="production">{t("Production")}</option>
</select>

        <button
          onClick={handleEvaluate}
          className="bg-green-600 hover:bg-green-700 rounded-lg font-semibold"
        >
          {t("Evaluate")}
        </button>

      </div>

    </div>

    {result && (

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          {t("Evaluation Result")}
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              {t("Status")}
            </p>

            <div className="mt-3">

              {result.enabled ? (

                <span className="bg-green-600 px-4 py-2 rounded-full font-semibold">
                  ✅ {t("Enabled")}
                </span>

              ) : (

                <span className="bg-red-600 px-4 py-2 rounded-full font-semibold">
                  ❌ {t("Disabled")}
                </span>

              )}

            </div>

          </div>

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              {t("User ID")}
            </p>

            <p className="text-2xl font-bold mt-2">
              {userId}
            </p>

          </div>

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              {t("Environment")}
            </p>

            <p className="text-xl font-bold mt-2">
              {result.environment || t("Production")}
            </p>

          </div>

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              Reason
            </p>

            <p className="mt-2">
              {result.reason || t("Evaluation completed successfully")}
            </p>

          </div>

        </div>

      </div>

    )}

  </div>
);

}