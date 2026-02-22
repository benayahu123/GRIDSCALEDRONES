"use client";

import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import SolutionsShowcase from '@/components/ui/SolutionsShowcase';
import CompareSlider from '@/components/ui/CompareSlider';
import {
    ShieldCheckIcon,
    MapIcon,
    ChartBarIcon,
} from "@heroicons/react/24/outline";

// Dynamically import ThreeDScene with SSR disabled
const ThreeDScene = dynamic(() => import('@/components/three/ThreeDScene'), {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-slate-50" />
});

export default function LandingPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/10">

            {/* Hero Section */}
            <section className="relative h-[85vh] flex items-center justify-start px-8 md:px-12 lg:px-24 overflow-hidden bg-slate-50">
                <div className="absolute inset-0 z-0">
                    <ThreeDScene />
                </div>

                {/* Subtle light overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/40 to-transparent z-10 pointer-events-none" />

                <div className="relative z-20 max-w-4xl pointer-events-none mt-12 md:mt-0">
                    <h2 className="text-4xl sm:text-6xl lg:text-8xl font-black leading-[1.05] tracking-tighter mb-8 pointer-events-auto text-slate-900">
                        Industrial <br />
                        <span className="text-blue-600">Spatial Data</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-xl pointer-events-auto leading-relaxed font-medium">
                        Next-generation autonomous LiDAR and radiometric inspections for utility grids and heavy infrastructure.
                    </p>
                    <div className="flex flex-wrap gap-5 pointer-events-auto">
                        <Link href="/quote">
                            <button className="px-10 py-5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-2xl active:scale-95">
                                Get a Quote
                            </button>
                        </Link>
                        <button className="px-10 py-5 border-2 border-slate-200 bg-white/50 backdrop-blur-md rounded-xl hover:bg-white transition-all font-bold text-slate-900 active:scale-95 shadow-sm">
                            Watch Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* Expertise Matrix */}
            <section className="py-24 px-8 md:px-12 lg:px-24 bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 text-center lg:text-left">
                        <h3 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-4">Precision Metrics</h3>
                        <h4 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Enterprise Scale Performance</h4>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                                <MapIcon className="w-6 h-6 text-blue-600" />
                            </div>
                            <h5 className="text-xl font-bold mb-3">Survey Accuracy</h5>
                            <p className="text-slate-500 mb-6">Deliverables exceed ASPRS Class I standards for accuracy and point density.</p>
                            <div className="text-4xl font-black text-blue-600">Sub-3cm</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Absolute RMS Error</div>
                        </div>

                        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                                <ShieldCheckIcon className="w-6 h-6 text-green-600" />
                            </div>
                            <h5 className="text-xl font-bold mb-3">Safety Compliance</h5>
                            <p className="text-slate-500 mb-6">Aviation-grade safety protocols with 100% mission redundancy.</p>
                            <div className="text-4xl font-black text-green-600">FL600</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Safety Certified OPS</div>
                        </div>

                        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200">
                            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                                <ChartBarIcon className="w-6 h-6 text-indigo-600" />
                            </div>
                            <h5 className="text-xl font-bold mb-3">Data Processing</h5>
                            <p className="text-slate-500 mb-6">Cloud-native AI automated feature extraction for BIM & GIS.</p>
                            <div className="text-4xl font-black text-indigo-600">1.2TB</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Weekly Data Throughput</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solutions Showcase Section */}
            <section className="relative py-40 px-8 md:px-12 lg:px-24 bg-slate-50 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-slate-200"></div>
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] z-0"></div>

                <div className="relative z-10">
                    <SolutionsShowcase />
                </div>
            </section>

            {/* Comparison Slider Section */}
            <section className="py-40 px-8 md:px-12 lg:px-24 bg-white relative">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20">
                        <h3 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Raw Data to Digital Twin</h3>
                        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                            Verify our output quality with a real-time comparison of raw drone capture vs survey-grade point cloud modeling.
                        </p>
                    </div>
                    <div className="flex items-center justify-center">
                        <CompareSlider />
                    </div>
                </div>
            </section>
        </main>
    );
}
