import { SidebarTrigger } from "./ui/sidebar";
import { User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 bg-zinc-100/70 backdrop-blur-md px-4 sm:px-6 py-3 shadow-lg flex items-center justify-between gap-4 z-50">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-black hover:text-purple-500 transition-colors sm:hidden" />

        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10  from-purple-900 to-pink-900 rounded-full flex items-center justify-center text-black font-bold"></div>
          <span className="hidden sm:block font-bold text-lg text-black"></span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10  from-purple-500 to-purple-400 rounded-full flex items-center justify-center text-white font-semibold cursor-pointer hover:opacity-90">
          <User className="h-5 w-5 text-cyan-800" />
        </div>
      </div>
    </nav>
  );
}
