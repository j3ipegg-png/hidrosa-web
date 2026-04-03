import React from "react";
import { Meteors } from "@/components/ui/meteors";

export function MeteorsDemo() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0F172A]">
      <div className=" w-full relative max-w-xs">
        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-500 to-teal-500 transform scale-[0.80] bg-red-500 rounded-full blur-3xl opacity-20" />
        <div className="relative shadow-xl bg-slate-900/50 border border-white/10 px-4 py-8 h-full overflow-hidden rounded-2xl flex flex-col justify-end items-start backdrop-blur-sm">
          <div className="h-5 w-5 rounded-full border flex items-center justify-center mb-4 border-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="h-2 w-2 text-gray-300"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25"
              />
            </svg>
          </div>

          <h1 className="font-bold text-xl text-white mb-4 relative z-50">
            Hidrosa Precision
          </h1>

          <p className="font-normal text-base text-slate-400 mb-4 relative z-50">
            Innovación constante en sistemas hidráulicos. Nuestra tecnología de meteoros visualiza la velocidad y precisión de nuestra manufactura CNC.
          </p>

          <button className="border px-4 py-1 rounded-lg border-gray-500 text-gray-300 hover:bg-white/5 transition-colors">
            Explorar
          </button>

          {/* Meaty part - Meteor effect */}
          <Meteors number={20} />
        </div>
      </div>
    </div>
  );
}
