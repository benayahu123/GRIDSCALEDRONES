"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
    BoltIcon,
    HomeModernIcon,
    ShieldCheckIcon,
    ArrowRightIcon,
    ChartBarIcon,
    CpuChipIcon,
    SignalIcon
} from "@heroicons/react/24/outline";

const solutions = [
    {
        id: 'grid',
        title: 'Power Line & Utility Inspection',
        icon: BoltIcon,
        problem: 'Identifying overgrown plants and worn equipment before they cause power outages.',
        solution: 'Automated 500kV corridor drone scanning to spot issues early and safely.',
        outcome: 'Prevent outages and reduce manual inspection risks.',
        color: 'from-blue-500 to-indigo-600',
        stats: { label: 'Detection Accuracy', value: '99.2%' },
        image: '/images/hero_thermal.jpg'
    },
    {
        id: 'bim',
        title: 'Construction & BIM Tracking',
        icon: HomeModernIcon,
        problem: 'Site rework caused by as-built deviations from the original architectural design.',
        solution: 'Daily high-resolution drone mapping to compare the site with your digital models.',
        outcome: 'Catch construction deviations early and stay on schedule.',
        color: 'from-emerald-500 to-teal-600',
        stats: { label: 'Deviation Check', value: '±2mm' },
        image: '/images/hero_construction.jpg'
    },
    {
        id: 'solar',
        title: 'Solar Farm Optimization',
        icon: SignalIcon,
        problem: 'Micro-cracks, faulty cells, and soiling reducing energy output.',
        solution: 'Radiometric thermal drone imaging that scans large solar fields to find faulty panels fast.',
        outcome: 'Boost energy output and maximize your ROI.',
        color: 'from-amber-500 to-orange-600',
        stats: { label: 'Thermal Precision', value: '0.01°C' },
        image: '/images/hero_lidar.jpg'
    }
];

export default function SolutionsShowcase() {
    const [activeSolution, setActiveSolution] = useState(solutions[0]);

    return (
        <div className="max-w-6xl mx-auto rounded-[3rem] bg-white p-8 md:p-16 shadow-2xl border border-slate-200 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-32 -mt-32 blur-3xl z-0" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
                {/* Left: Navigation */}
                <div className="lg:col-span-5 space-y-4">
                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-8 leading-tight">
                        Solve Infrastructure <br />
                        <span className="text-blue-600">Challenges with Data</span>
                    </h3>

                    <div className="space-y-3">
                        {solutions.map((sol) => (
                            <button
                                key={sol.id}
                                onClick={() => setActiveSolution(sol)}
                                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center gap-5 group ${activeSolution.id === sol.id
                                    ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-[1.02]'
                                    : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300'
                                    }`}
                            >
                                <div className={`p-3 rounded-xl transition-colors ${activeSolution.id === sol.id ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-400 group-hover:text-blue-600'
                                    }`}>
                                    <sol.icon className="w-6 h-6" />
                                </div>
                                <span className="font-black uppercase tracking-widest text-xs">{sol.title}</span>
                                <ArrowRightIcon className={`w-4 h-4 ml-auto transition-transform ${activeSolution.id === sol.id ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Detailed View */}
                <div className="lg:col-span-7">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSolution.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-200 min-h-[500px] flex flex-col justify-between"
                        >
                            <div>
                                <div className={`inline-flex items-center gap-2 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-white bg-gradient-to-r ${activeSolution.color} mb-6 shadow-lg`}>
                                    <CpuChipIcon className="w-4 h-4" />
                                    Active Solution Layer
                                </div>

                                <div className="w-full h-40 sm:h-48 md:h-56 mb-8 rounded-2xl overflow-hidden shadow-md">
                                    <img src={activeSolution.image} alt={activeSolution.title} className="w-full h-full object-cover" />
                                </div>

                                <div className="space-y-10">
                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">The Challenge</p>
                                        <h4 className="text-2xl font-bold text-slate-800 leading-tight italic">"{activeSolution.problem}"</h4>
                                    </div>

                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Our Methodology</p>
                                        <p className="text-lg text-slate-600 font-medium leading-relaxed">{activeSolution.solution}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-8 pt-6 border-t border-slate-200">
                                        <div>
                                            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Key Outcome</p>
                                            <p className="text-sm font-bold text-slate-900">{activeSolution.outcome}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{activeSolution.stats.label}</p>
                                            <p className="text-2xl font-black text-slate-900">{activeSolution.stats.value}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12">
                                <Link href="/quote" className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs uppercase tracking-[0.2em] transition-all shadow-xl hover:shadow-blue-500/20 active:scale-95 group">
                                    Request This Solution Portfolio
                                    <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
