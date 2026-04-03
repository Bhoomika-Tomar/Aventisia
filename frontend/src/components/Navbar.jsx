import { Bell } from "lucide-react";

export default function Navbar() {
  return (
    <div className="h-14 bg-gradient-to-r from-secondary to-primary flex items-center px-6 text-white">
      
      {/* Left: Workspace + Dropdown */}
      <div className="flex items-center gap-4 w-1/3">
        <span className="font-semibold text-med">Worcspace</span>
        
        <select className="bg-white/10 text-white text-sm px-2 py-1 rounded outline-none">
          <option>Worcspace 1</option>
          <option>Worcspace 2</option>
        </select>
      </div>

      {/* Center: Search */}
      <div className="flex justify-center w-1/3">
        <input
          placeholder="Search..."
          className="w-[260px] bg-white/10 px-3 py-1.5 rounded-md outline-none text-sm placeholder-white/70"
        />
      </div>

      {/* Right: Notification + GK */}
      <div className="flex justify-end items-center gap-4 w-1/3">
        
        {/* Notification */}
        <Bell size={18} className="cursor-pointer text-white/80 hover:text-white" />

        {/* Avatar */}
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm">
          GK
        </div>
      </div>

    </div>
  );
}