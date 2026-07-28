import { useState } from "react";
import { evaluateFlag } from "../api/evaluate";


export default function EvaluateFlag(){

const flagId = 1;

const [userId,setUserId] = useState("");

const [environment, setEnvironment] = useState("development");

const [result,setResult] = useState<any>(null);



const handleEvaluate = async () => {

  try {

    const data = await evaluateFlag(
      flagId,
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

    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      <h1 className="text-3xl font-bold text-green-400">
        Evaluate Feature Flag
      </h1>

      <p className="text-slate-400 mt-2">
        Test whether a feature flag will be enabled for a specific user.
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
          className="bg-slate-800 border border-slate-700 rounded-lg p-3"
        >
          <option>Development</option>
          <option>Testing</option>
          <option selected>Production</option>
        </select>

        <button
          onClick={handleEvaluate}
          className="bg-green-600 hover:bg-green-700 rounded-lg font-semibold"
        >
          Evaluate
        </button>

      </div>

    </div>

    {result && (

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Evaluation Result
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              Status
            </p>

            <div className="mt-3">

              {result.enabled ? (

                <span className="bg-green-600 px-4 py-2 rounded-full font-semibold">
                  ✅ Enabled
                </span>

              ) : (

                <span className="bg-red-600 px-4 py-2 rounded-full font-semibold">
                  ❌ Disabled
                </span>

              )}

            </div>

          </div>

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              User ID
            </p>

            <p className="text-2xl font-bold mt-2">
              {userId}
            </p>

          </div>

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              Environment
            </p>

            <p className="text-xl font-bold mt-2">
              {result.environment || "Production"}
            </p>

          </div>

          <div className="bg-slate-800 rounded-lg p-5">

            <p className="text-slate-400 text-sm">
              Reason
            </p>

            <p className="mt-2">
              {result.reason || "Evaluation completed successfully"}
            </p>

          </div>

        </div>

      </div>

    )}

  </div>
);

}