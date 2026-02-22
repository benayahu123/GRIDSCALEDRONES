"use client";

import React from 'react';
import Link from 'next/link';

export default function Navbar() {
    return (
        <header className="sticky top-0 left-0 w-full flex items-center justify-between p-6 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
            <Link href="/">
                <h1 className="text-2xl font-black tracking-tighter text-slate-900 italic">
                    GRIDSCALE<span className="text-blue-600 underline decoration-blue-500/30 underline-offset-4">DRONES</span>
                </h1>
            </Link>
            <div className="hidden lg:flex gap-8 font-bold text-sm uppercase tracking-widest text-slate-600">
                <Link href="/services/lidar" className="hover:text-blue-600 transition-colors">LiDAR</Link>
                <Link href="/services/construction" className="hover:text-blue-600 transition-colors">BIM</Link>
                <Link href="/services/thermal" className="hover:text-blue-600 transition-colors">Thermal</Link>
                <Link href="#" className="hover:text-blue-600 transition-colors">Data Portal</Link>
            </div>
            <Link href="/quote">
                <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all shadow-lg active:scale-95">
                    Request Quote
                </button>
            </Link>
        </header>
    );
}
