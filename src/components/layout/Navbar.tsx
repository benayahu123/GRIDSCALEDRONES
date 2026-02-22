"use client";

import React from 'react';
import Link from 'next/link';
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <header className="sticky top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
            <div className="flex items-center justify-between p-4 md:p-6 max-w-7xl mx-auto">
                <Link href="/" onClick={() => setIsOpen(false)}>
                    <h1 className="text-xl md:text-2xl font-black tracking-tighter text-slate-900 italic">
                        GRIDSCALE<span className="text-blue-600 underline decoration-blue-500/30 underline-offset-4">DRONES</span>
                    </h1>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex gap-8 font-bold text-sm uppercase tracking-widest text-slate-600">
                    <Link href="/services/lidar" className="hover:text-blue-600 transition-colors">LiDAR</Link>
                    <Link href="/services/construction" className="hover:text-blue-600 transition-colors">BIM</Link>
                    <Link href="/services/thermal" className="hover:text-blue-600 transition-colors">Thermal</Link>
                    <Link href="#" className="hover:text-blue-600 transition-colors">Data Portal</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/quote" className="hidden sm:block">
                        <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all shadow-lg active:scale-95 text-sm uppercase tracking-wider">
                            Request Quote
                        </button>
                    </Link>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        {isOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-white border-t border-slate-100 p-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                    <nav className="flex flex-col gap-4">
                        {[
                            { name: 'LiDAR Survey', href: '/services/lidar' },
                            { name: 'BIM Integration', href: '/services/construction' },
                            { name: 'Thermal Intelligence', href: '/services/thermal' },
                            { name: 'Request a Quote', href: '/quote' },
                        ].map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-black text-slate-900 uppercase tracking-tight hover:text-blue-600 border-b border-slate-50 pb-2"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
