import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../api/firebase";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-[#071014] flex items-center justify-center">

      <div className="w-[430px] rounded-[32px] bg-white/5 backdrop-blur-3xl border border-emerald-400/20 p-10 shadow-[0_0_60px_rgba(16,185,129,.25)]">

        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-4xl">
            🔑
          </div>
        </div>

        <h1 className="text-3xl font-bold text-white text-center">
          Forgot Password
        </h1>

        <p className="text-center text-slate-400 mt-2 mb-8">
          Enter your email to receive a reset link.
        </p>

        <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full h-14 rounded-2xl bg-[#10191d] border border-slate-700 px-5 text-white mb-6 outline-none focus:border-emerald-400"
/>

        <button
  onClick={async () => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
      alert("Password reset email sent successfully!");
    } catch (error: any) {
      alert(error.code);
    }
  }}
  className="w-full h-14 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 text-black font-bold hover:scale-105 transition"
>
  Send Reset Link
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