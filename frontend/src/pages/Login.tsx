import { useState } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";     
import { signInWithPopup } from "firebase/auth";
import {
  auth,
  googleProvider,
  githubProvider,
} from "../api/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    console.log(result.user);

    navigate("/loading");

    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);

  } catch (error) {
    console.log(error);
  }
};

const handleGithubLogin = async () => {
  try {
    await signInWithPopup(auth, githubProvider);

    navigate("/loading");

    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);

  } catch (error) {
    console.log(error);
    alert("GitHub Sign In failed");
  }
};

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#071014] flex flex-col items-center">

      {/* Background Glow */}

<div className="glow-left absolute -top-44 -left-44 w-[500px] h-[500px] rounded-full bg-emerald-500/20 blur-[170px]" />

<div className="glow-right absolute -bottom-44 -right-44 w-[500px] h-[500px] rounded-full bg-green-400/20 blur-[170px]" />

<div className="glow-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-400/10 blur-[160px]" />
      {/* Floating Shapes */}

      <div className="glass-float-left absolute top-16 left-20 w-32 h-32 rounded-[35px] bg-white/5 backdrop-blur-xl border border-emerald-400/10"></div>

      <div className="glass-float-right absolute bottom-20 right-20 w-24 h-24 rounded-[30px] bg-white/5 backdrop-blur-xl border border-emerald-400/10"></div>

      <div className="particle-1 absolute top-1/3 right-32 w-5 h-5 rounded-full bg-emerald-400"></div>

      <div className="particle-2 absolute bottom-1/4 left-40 w-3 h-3 rounded-full bg-green-400"></div>

      <div className="particle-3 absolute top-24 right-[20%] w-2 h-2 rounded-full bg-emerald-300"></div>

<div className="particle-1 absolute top-[55%] left-[12%] w-2 h-2 rounded-full bg-green-300"></div>

<div className="particle-2 absolute bottom-[15%] right-[35%] w-3 h-3 rounded-full bg-emerald-400"></div>

      {/* Login Card */}

      <div className="min-h-screen w-full flex items-center justify-center px-4">

<div className="login-card-animation w-full max-w-5xl h-[540px] rounded-[32px]
bg-white/5 backdrop-blur-3xl
border border-emerald-400/20
shadow-[0_0_60px_rgba(16,185,129,.25)]
overflow-hidden
grid grid-cols-2">
        
{/* LEFT PANEL */}

<div
  className="
  relative
  flex
  flex-col
  justify-center
  items-center
  bg-gradient-to-br
from-[#10251d]
via-[#0b1311]
to-[#050708]
  overflow-hidden

  rounded-tr-[170px]
  rounded-br-[170px]
  "
>
  {/* Background Glow */}
  <div className="absolute -top-10 -left-10 w-52 h-52 bg-emerald-400/20 rounded-full blur-3xl"></div>

  <div className="absolute bottom-0 right-0 w-48 h-48 bg-green-500/20 rounded-full blur-3xl"></div>

  {/* Floating Circle */}
  <div className="absolute top-14 right-12 w-5 h-5 bg-emerald-400 rounded-full animate-pulse"></div>

  <div className="absolute bottom-20 left-12 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>

  {/* Main Icon */}
  <div className="relative -mt-8 z-10 w-28 h-28 rounded-[35px]
      bg-gradient-to-br from-emerald-400 via-green-500 to-lime-400
      flex items-center justify-center
      shadow-[0_0_45px_rgba(16,185,129,.6)]">

      <ShieldCheck size={56} className="text-white"/>
  </div>

  <h1 className="relative z-10 text-3xl font-bold text-white mt-8">
      Feature Flag Hub
  </h1>

  <p className="relative z-10 text-center text-slate-300 mt-4 leading-7 max-w-sm">
      Deploy Features Safely <br/>
      Without Affecting Users
  </p>

  

</div>

{/* RIGHT PANEL */}

<div className="flex flex-col justify-center px-8 py-9">
        {/* Tabs */}

        <div className="flex bg-[#10191d] rounded-full p-1 mb-1
        ">

          <button className="flex-1 py-3 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 text-white font-semibold">
            Sign In
          </button>

          <button
  type="button"
  onClick={() => navigate("/signup")}
  className="flex-1 py-3 rounded-full text-slate-400 hover:text-white transition"
>
  Sign Up
</button>

        </div>
        {/* Email */}

        <div className="mb-4">

          <label className="block text-slate-300 text-sm mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 rounded-2xl bg-[#10191d] border border-emerald-400/10 px-5 text-white outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
          />

        </div>

        {/* Password */}

        <div className="mb-4">

          <label className="block text-slate-300 text-sm mb-2">
            Password
          </label>

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 rounded-2xl bg-[#10191d] border border-emerald-400/10 px-5 pr-14 text-white outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>

          </div>

        </div>

        {/* Remember */}

        <div className="flex items-center justify-between mb-4">

          <label className="flex items-center gap-2 text-slate-400 text-sm">

            <input
              type="checkbox"
              className="accent-emerald-500"
            />

            Remember me

          </label>

          <button
onClick={() => navigate("/forgot-password")}
className="text-emerald-400 hover:underline text-sm"
>
  Forgot Password?
</button>

        </div>

        {/* Sign In */}

        <button
onClick={async () => {
  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  try {
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    navigate("/loading");

    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);

  } catch (error: any) {
    alert(error.message);
  }
}}
className="w-full h-12 rounded-xl bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-400 text-black font-bold text-lg hover:scale-105 transition duration-300 shadow-[0_0_30px_rgba(16,185,129,.45)]"
        >
          Sign In →
        </button>

        <div className="flex items-center my-6">

          <div className="flex-1 h-px bg-slate-700"></div>

          <span className="px-4 text-xs text-slate-500">
            OR CONTINUE WITH
          </span>

          <div className="flex-1 h-px bg-slate-700"></div>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <button
  onClick={handleGoogleLogin}
  className="h-14 rounded-2xl bg-[#10191d] border border-slate-700 text-white hover:border-emerald-400 transition"
>
  Google
</button>

          <button
  onClick={handleGithubLogin}
  className="h-14 rounded-2xl bg-[#10191d] border border-slate-700 text-white hover:border-emerald-400 transition"
>
  GitHub
</button>

        </div>
        <div className="mt-6 text-center">

          <span className="text-slate-400">
            Don't have an account?
          </span>

          <button
onClick={() => navigate("/signup")}
className="ml-2 text-emerald-400 hover:text-emerald-300 font-semibold transition"
>
  Sign Up
</button>

        </div>

        <div className="mt-6 text-center">

          <p className="text-slate-500 text-sm">
            © 2026 Feature Flag Hub
          </p>

          <p className="text-slate-600 text-xs mt-2">
            Secure • Fast • Reliable
          </p>

        </div>

      </div>

    </div>

    </div>

    {/* ABOUT FEATURE FLAG HUB */}

<section className="w-full max-w-5xl mt-20 px-8 py-16 text-center">

  <p className="text-emerald-400 font-semibold tracking-widest text-sm mb-3">
    ABOUT THE PROJECT
  </p>

  <h2 className="text-4xl font-bold text-white mb-6">
    What is Feature Flag Hub?
  </h2>

  <p className="max-w-3xl mx-auto text-slate-400 text-lg leading-8">
    Feature Flag Hub is a feature management platform that helps teams
    safely control and release application features without changing or
    redeploying the entire application.
  </p>

  <p className="max-w-3xl mx-auto text-slate-500 mt-5 leading-7">
    It allows developers to enable or disable features, target specific
    users, manage different environments, control gradual rollouts, and
    evaluate feature flags safely.
  </p>

</section>

    {/* KEY FEATURES */}

<section className="w-full max-w-5xl mt-10 px-8 py-16">

  <div className="text-center mb-12">

    <p className="text-emerald-400 font-semibold tracking-widest text-sm mb-3">
      KEY FEATURES
    </p>

    <h2 className="text-4xl font-bold text-white mb-4">
      Everything You Need to Manage Features
    </h2>

    <p className="text-slate-400 max-w-2xl mx-auto leading-7">
      Feature Flag Hub provides powerful controls to safely manage,
      test, and release application features.
    </p>

  </div>


  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* Feature 1 */}

    <div className="p-6 rounded-3xl bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40 hover:bg-white/10
                    transition duration-300">

      <div className="w-12 h-12 rounded-2xl bg-emerald-400/10
                      flex items-center justify-center mb-5">

        <span className="text-2xl">🎯</span>

      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        User Targeting
      </h3>

      <p className="text-slate-400 leading-6">
        Enable features for specific users and control exactly
        who can access new functionality.
      </p>

    </div>


    {/* Feature 2 */}

    <div className="p-6 rounded-3xl bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40 hover:bg-white/10
                    transition duration-300">

      <div className="w-12 h-12 rounded-2xl bg-emerald-400/10
                      flex items-center justify-center mb-5">

        <span className="text-2xl">🌍</span>

      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Environment Management
      </h3>

      <p className="text-slate-400 leading-6">
        Manage feature behaviour across Development, Testing,
        and Production environments.
      </p>

    </div>


    {/* Feature 3 */}

    <div className="p-6 rounded-3xl bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40 hover:bg-white/10
                    transition duration-300">

      <div className="w-12 h-12 rounded-2xl bg-emerald-400/10
                      flex items-center justify-center mb-5">

        <span className="text-2xl">📊</span>

      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Gradual Rollouts
      </h3>

      <p className="text-slate-400 leading-6">
        Release features gradually using controlled rollout
        percentages and reduce deployment risk.
      </p>

    </div>


    {/* Feature 4 */}

    <div className="p-6 rounded-3xl bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40 hover:bg-white/10
                    transition duration-300">

      <div className="w-12 h-12 rounded-2xl bg-emerald-400/10
                      flex items-center justify-center mb-5">

        <span className="text-2xl">🛡️</span>

      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Safe Deployment
      </h3>

      <p className="text-slate-400 leading-6">
        Quickly enable or disable features without redeploying
        the entire application.
      </p>

    </div>


    {/* Feature 5 */}

    <div className="p-6 rounded-3xl bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40 hover:bg-white/10
                    transition duration-300">

      <div className="w-12 h-12 rounded-2xl bg-emerald-400/10
                      flex items-center justify-center mb-5">

        <span className="text-2xl">⚙️</span>

      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Feature Evaluation
      </h3>

      <p className="text-slate-400 leading-6">
        Evaluate feature flags based on users, environments,
        targeting rules, and configuration.
      </p>

    </div>


    {/* Feature 6 */}

    <div className="p-6 rounded-3xl bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40 hover:bg-white/10
                    transition duration-300">

      <div className="w-12 h-12 rounded-2xl bg-emerald-400/10
                      flex items-center justify-center mb-5">

        <span className="text-2xl">📈</span>

      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Evaluation Analytics
      </h3>

      <p className="text-slate-400 leading-6">
        Track feature flag evaluations and monitor how features
        are being used over time.
      </p>

    </div>

  </div>

</section>

{/* HOW IT WORKS */}

<section className="w-full max-w-5xl mt-10 px-8 py-16">

  <div className="text-center mb-12">

    <p className="text-emerald-400 font-semibold tracking-widest text-sm mb-3">
      HOW IT WORKS
    </p>

    <h2 className="text-4xl font-bold text-white mb-4">
      Manage Features in Simple Steps
    </h2>

    <p className="text-slate-400 max-w-2xl mx-auto leading-7">
      Feature Flag Hub makes feature management simple, controlled,
      and safe from development to production.
    </p>

  </div>


  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

    {/* Step 1 */}

    <div className="relative text-center p-6 rounded-3xl
                    bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40
                    transition duration-300">

      <div className="mx-auto w-14 h-14 rounded-full
                      bg-gradient-to-br from-emerald-400 to-green-500
                      flex items-center justify-center
                      text-black font-bold text-xl
                      shadow-[0_0_25px_rgba(16,185,129,.35)]">

        01

      </div>

      <h3 className="text-xl font-semibold text-white mt-5 mb-3">
        Create
      </h3>

      <p className="text-slate-400 leading-6">
        Create a feature flag and define how the feature
        should behave.
      </p>

    </div>


    {/* Step 2 */}

    <div className="relative text-center p-6 rounded-3xl
                    bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40
                    transition duration-300">

      <div className="mx-auto w-14 h-14 rounded-full
                      bg-gradient-to-br from-emerald-400 to-green-500
                      flex items-center justify-center
                      text-black font-bold text-xl
                      shadow-[0_0_25px_rgba(16,185,129,.35)]">

        02

      </div>

      <h3 className="text-xl font-semibold text-white mt-5 mb-3">
        Configure
      </h3>

      <p className="text-slate-400 leading-6">
        Configure users, groups, targeting rules, environments,
        and rollout settings.
      </p>

    </div>


    {/* Step 3 */}

    <div className="relative text-center p-6 rounded-3xl
                    bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40
                    transition duration-300">

      <div className="mx-auto w-14 h-14 rounded-full
                      bg-gradient-to-br from-emerald-400 to-green-500
                      flex items-center justify-center
                      text-black font-bold text-xl
                      shadow-[0_0_25px_rgba(16,185,129,.35)]">

        03

      </div>

      <h3 className="text-xl font-semibold text-white mt-5 mb-3">
        Evaluate
      </h3>

      <p className="text-slate-400 leading-6">
        Evaluate the feature for a user and determine whether
        it should be enabled.
      </p>

    </div>


    {/* Step 4 */}

    <div className="relative text-center p-6 rounded-3xl
                    bg-white/5 border border-emerald-400/10
                    hover:border-emerald-400/40
                    transition duration-300">

      <div className="mx-auto w-14 h-14 rounded-full
                      bg-gradient-to-br from-emerald-400 to-green-500
                      flex items-center justify-center
                      text-black font-bold text-xl
                      shadow-[0_0_25px_rgba(16,185,129,.35)]">

        04

      </div>

      <h3 className="text-xl font-semibold text-white mt-5 mb-3">
        Roll Out
      </h3>

      <p className="text-slate-400 leading-6">
        Gradually release the feature to users while monitoring
        its behaviour and usage.
      </p>

    </div>

  </div>

</section>

{/* WHY FEATURE FLAGS */}

<section className="w-full max-w-5xl mt-10 px-8 py-16">

  <div className="text-center mb-12">

    <p className="text-emerald-400 font-semibold tracking-widest text-sm mb-3">
      WHY FEATURE FLAGS?
    </p>

    <h2 className="text-4xl font-bold text-white mb-4">
      Release With Confidence
    </h2>

    <p className="text-slate-400 max-w-2xl mx-auto leading-7">
      Feature flags help development teams separate feature deployment
      from code deployment and reduce the risk of releasing new features.
    </p>

  </div>


  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    {/* Card 1 */}

    <div className="p-7 rounded-3xl bg-white/5
                    border border-emerald-400/10
                    hover:border-emerald-400/40
                    transition duration-300">

      <div className="text-3xl mb-5">
        🛡️
      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Reduce Risk
      </h3>

      <p className="text-slate-400 leading-7">
        Test and release new functionality gradually instead of
        exposing it to every user at once.
      </p>

    </div>


    {/* Card 2 */}

    <div className="p-7 rounded-3xl bg-white/5
                    border border-emerald-400/10
                    hover:border-emerald-400/40
                    transition duration-300">

      <div className="text-3xl mb-5">
        ⚡
      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Faster Releases
      </h3>

      <p className="text-slate-400 leading-7">
        Deploy code when it is ready and control when the feature
        becomes available to users.
      </p>

    </div>


    {/* Card 3 */}

    <div className="p-7 rounded-3xl bg-white/5
                    border border-emerald-400/10
                    hover:border-emerald-400/40
                    transition duration-300">

      <div className="text-3xl mb-5">
        🎯
      </div>

      <h3 className="text-xl font-semibold text-white mb-3">
        Better Control
      </h3>

      <p className="text-slate-400 leading-7">
        Control features by user, group, environment, targeting
        rules, and rollout percentage.
      </p>

    </div>

  </div>


  {/* Final Message */}

  <div className="mt-14 text-center p-10 rounded-[32px]
                  bg-gradient-to-br from-emerald-400/10
                  to-green-500/5
                  border border-emerald-400/20">

    <h3 className="text-2xl font-bold text-white mb-4">
      Build. Control. Release. 🚀
    </h3>

    <p className="text-slate-400 max-w-2xl mx-auto leading-7">
      Feature Flag Hub gives teams the flexibility to manage
      application features safely and deliver better experiences
      to users.
    </p>

  </div>

</section>

{/* FOOTER */}

<footer className="w-full max-w-5xl mt-10 px-8 py-10 text-center
                   border-t border-emerald-400/10">

  <div className="flex items-center justify-center gap-2 mb-3">

    <ShieldCheck
      size={22}
      className="text-emerald-400"
    />

    <span className="text-white font-semibold">
      Feature Flag Hub
    </span>

  </div>

  <p className="text-slate-500 text-sm">
    Secure • Fast • Reliable
  </p>

  <p className="text-slate-600 text-xs mt-3">
    © 2026 Feature Flag Hub. All rights reserved.
  </p>

</footer>

</div>

  );
}