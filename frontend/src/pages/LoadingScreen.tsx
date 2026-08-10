export default function LoadingScreen() {
  return (
    <div className="relative min-h-screen bg-[#071014] flex flex-col items-center justify-center overflow-hidden">

      {/* Background glow */}

      <div className="absolute inset-0 pointer-events-none">

        <div
  className="loading-particle"
  style={{ left: "15%", top: "70%", animationDelay: "0s" }}
/>

<div
  className="loading-particle"
  style={{ left: "25%", top: "40%", animationDelay: "1s" }}
/>

<div
  className="loading-particle"
  style={{ left: "75%", top: "65%", animationDelay: "2s" }}
/>

<div
  className="loading-particle"
  style={{ left: "85%", top: "35%", animationDelay: "3s" }}
/>

<div
  className="loading-particle"
  style={{ left: "60%", top: "20%", animationDelay: "1.5s" }}
/>

        <div className="loading-glow absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="loading-glow absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-green-500/10 blur-3xl" />

      </div>


      {/* Logo */}

      <div className="relative flex items-center justify-center">

        {/* Rotating ring */}

        <div className="loading-ring absolute w-32 h-32 rounded-full border border-emerald-400/20 border-t-emerald-400" />

        {/* Glow behind logo */}

        <div className="absolute w-28 h-28 rounded-full bg-emerald-500/20 blur-2xl" />

        {/* Logo */}

        <div className="loading-logo relative w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-5xl shadow-[0_0_45px_rgba(16,185,129,.55)]">
          🚩
        </div>

      </div>


      {/* Title */}

      <h1 className="mt-10 text-4xl font-extrabold tracking-tight text-white">
        Feature Flag Hub
      </h1>


      {/* Loading message */}

      <div className="flex items-center gap-1 mt-3 text-slate-400">

        <span>Initializing platform</span>

        <span className="loading-dot">.</span>
        <span className="loading-dot">.</span>
        <span className="loading-dot">.</span>

      </div>


      {/* Progress bar */}

      <div className="mt-8 w-72 h-2 bg-slate-800 rounded-full overflow-hidden">

        <div className="relative h-full w-full overflow-hidden">

          <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-[loadingShine_1.8s_linear_infinite]" />

        </div>

      </div>


      {/* Status */}

      <p className="mt-4 text-xs text-slate-600 tracking-widest uppercase">
        Secure environment initialization
      </p>

    </div>
  );
}