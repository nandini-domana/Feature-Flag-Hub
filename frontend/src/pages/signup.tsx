import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../api/firebase";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

  return (

    <div className="relative min-h-screen bg-[#071014] flex items-center justify-center overflow-hidden">

<div className="absolute inset-0 pointer-events-none">

  <div className="ambient-1 absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />

  <div className="ambient-2 absolute -bottom-32 -right-32 w-[450px] h-[450px] rounded-full bg-green-400/10 blur-3xl" />

  <div className="ambient-3 absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-emerald-300/5 blur-3xl" />

</div>

      <div className="relative w-[430px] rounded-[32px] bg-white/5 backdrop-blur-3xl border border-emerald-400/20 p-10 shadow-[0_0_60px_rgba(16,185,129,.25)] overflow-hidden">

<div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />

<div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-500/10 rounded-full blur-3xl" />

        <h1 className="text-4xl font-extrabold text-white text-center tracking-tight">
  Create Account
</h1>

        <p className="text-center text-slate-400 mt-2 mb-8">
          Join Feature Flag Hub
        </p>

        <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full h-14 rounded-2xl bg-[#10191d] border border-slate-700 px-5 text-white mb-4"
/>

        <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full h-14 rounded-2xl bg-[#10191d] border border-slate-700 px-5 text-white mb-4"
/>

        <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full h-14 rounded-2xl bg-[#10191d] border border-slate-700 px-5 text-white mb-6"
/>

        <button
  onClick={async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: name,
      });

      alert("Account created successfully!");
      navigate("/");
    } catch (error: any) {
      alert(error.message);
    }
  }}
  className="w-full h-14 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 text-black font-bold hover:scale-105 transition"
>
  Create Account
</button>

        <button
  onClick={() => navigate("/")}
  className="w-full mt-5 text-emerald-400 hover:underline"
>
  ← Back to Login
</button>

      </div>

    </div>
  );
}