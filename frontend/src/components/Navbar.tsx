import { Bell, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950 px-6">
      <h2 className="text-lg font-semibold">Feature Flag Hub</h2>

      <div className="flex items-center gap-4">
        <Bell className="cursor-pointer" size={20} />
        <User className="cursor-pointer" size={20} />
      </div>
    </header>
  );
}