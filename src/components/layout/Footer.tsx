"use client";

import React from 'react';
import Link from 'next/link';
import { GlobeAltIcon } from "@heroicons/react/24/outline";

export default function Footer() {
    return (
        <footer className="py-32 border-t border-slate-200 bg-white">
            <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 text-left">
                <div className="col-span-1 lg:col-span-1">
                    <h2 className="text-2xl font-black tracking-tighter text-slate-900 mb-6 italic">
                        GRIDSCALE<span className="text-blue-600 underline decoration-blue-500/30 underline-offset-4">DRONES</span>
                    </h2>
                    <p className="text-slate-500 text-sm leading-relaxed mb-8">
                        The intelligence layer for heavy infrastructure. Deploying autonomous spatial computing to secure the world's power grids and worksites.
                    </p>
                    <div className="flex gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 cursor-pointer transition-all">
                            <GlobeAltIcon className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Services</h4>
                    <ul className="space-y-4 text-sm font-bold text-slate-600">
                        <li><Link href="/services/lidar" className="hover:text-blue-600 transition-colors">LiDAR Terrain Mapping</Link></li>
                        <li><Link href="/services/construction" className="hover:text-blue-600 transition-colors">BIM Progress Monitoring</Link></li>
                        <li><Link href="/services/thermal" className="hover:text-blue-600 transition-colors">Utility Thermal Audits</Link></li>
                        <li><Link href="#" className="hover:text-blue-600 transition-colors">Transmission Line Patrols</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Headquarters</h4>
                    <div className="space-y-6">
                        <div>
                            <p className="text-xs font-black text-slate-900 uppercase mb-1">USA [HUB]</p>
                            <p className="text-sm text-slate-500">1200 Drone Plaza, <br />Austin, TX 78701</p>
                        </div>
                        <div>
                            <p className="text-xs font-black text-slate-900 uppercase mb-1">EUROPE [R&D]</p>
                            <p className="text-sm text-slate-500">Tech-Park G, <br />Berlin, Germany 10115</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Operational Data</h4>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] font-black uppercase text-slate-400">System Status</span>
                            <span className="flex items-center gap-1.5 text-[10px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                OPERATIONAL
                            </span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-500">Monthly Flights</span>
                                <span className="text-xs font-bold text-slate-900">1,240+</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-500">Survey Accuracy</span>
                                <span className="text-xs font-bold text-slate-900">0.02m</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center px-8 border-t border-slate-100 pt-12">
                <div className="flex flex-wrap justify-center gap-8 mb-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <Link href="/quote" className="hover:text-slate-900 transition-colors underline underline-offset-4 decoration-blue-500/20">Get a Proposal</Link>
                    <Link href="#" className="hover:text-slate-900 transition-colors">Terms of Service</Link>
                    <Link href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-slate-900 transition-colors">Safety Data</Link>
                    <Link href="#" className="hover:text-slate-900 transition-colors">Legal BVLOS</Link>
                </div>
                <p className="text-slate-400 font-bold tracking-widest uppercase text-[10px]">
                    © 2026 GridScale Drones — Global Aerial Intelligence
                </p>
            </div>
        </footer>
    );
}
