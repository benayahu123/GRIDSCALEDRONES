"use client";

import React from 'react';
import { PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

export default function TopHeader() {
    return (
        <div className="bg-slate-900 text-white py-2 px-6 text-sm flex justify-between items-center z-[60] relative">
            <div className="flex gap-6 items-center">
                <span className="flex items-center gap-2">
                    <PhoneIcon className="w-4 h-4 text-blue-400" />
                    +1 (888) GRID-SAFE
                </span>
                <span className="hidden md:flex items-center gap-2">
                    <EnvelopeIcon className="w-4 h-4 text-blue-400" />
                    contact@gridscaledrones.com
                </span>
            </div>
            <div className="flex gap-4 items-center">
                <span className="bg-blue-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter">New</span>
                <span className="hidden sm:inline">2026 Autonomous BVLOS Waiver Approved</span>
            </div>
        </div>
    );
}
