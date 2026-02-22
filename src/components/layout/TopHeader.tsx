"use client";

import React from 'react';
import { PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

export default function TopHeader() {
    return (
        <div className="bg-slate-900 text-white py-2 px-6 text-[10px] sm:text-sm flex justify-between items-center z-[60] relative border-b border-white/5">
            <div className="flex gap-4 sm:gap-6 items-center">
                <span className="flex items-center gap-1.5 font-bold">
                    <PhoneIcon className="w-3.5 h-3.5 text-blue-400" />
                    <span className="hidden xs:inline">+1 (888) GRID-SAFE</span>
                    <span className="xs:hidden">CALL</span>
                </span>
                <span className="hidden md:flex items-center gap-2">
                    <EnvelopeIcon className="w-4 h-4 text-blue-400" />
                    contact@gridscaledrones.com
                </span>
            </div>
            <div className="flex gap-4 items-center overflow-hidden">
                <span className="bg-blue-600 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter shrink-0">BVLOS APPROVED</span>
                <span className="hidden sm:inline font-medium text-slate-400 truncate">2026 Autonomous Waiver Active</span>
            </div>
        </div>
    );
}
