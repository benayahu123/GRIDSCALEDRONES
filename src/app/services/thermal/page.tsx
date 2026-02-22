import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Thermal Efficiency Audits | GridScale Drones',
    description: 'AI-powered thermal inspections for utility grids, solar farms, and building envelopes. Detect heat anomalies and energy loss with survey-grade precision.',
};

export default function ThermalPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/10">
            {/* Hero Section */}
            <section className="relative py-32 px-8 md:px-12 lg:px-24 bg-white border-b border-slate-100 overflow-hidden">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="max-w-4xl">
                        <h3 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-4">Utility Infrastructure</h3>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter">
                            <span className="text-blue-600">Thermal Intelligence</span> <br />
                            for Utility Grids
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 leading-relaxed mb-12 max-w-2xl font-medium">
                            Automated anomaly detection across thousands of assets. Our radiometric sensors identify fault points before they cause downtime.
                        </p>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-orange-600/5 rounded-[3rem] blur-2xl group-hover:bg-orange-600/10 transition-all duration-700" />
                        <div className="relative aspect-[16/10] bg-slate-100 rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl">
                            <img
                                src="/images/hero_thermal.jpg"
                                alt="Radiometric Thermal Inspection"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Display */}
            <section className="py-24 px-8 md:px-12 lg:px-24 bg-slate-50">
                <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
                    <div className="group relative aspect-[16/10] bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md">
                        <img
                            src="/images/hero_thermal.jpg"
                            alt="Solar Farm Thermal"
                            className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.7] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                        <div className="absolute bottom-8 left-8">
                            <h4 className="text-xl font-black tracking-tight text-white">Solar Farm Analysis</h4>
                            <p className="text-slate-300 font-medium">Hot-spot detection at the cell level.</p>
                        </div>
                    </div>
                    <div className="group relative aspect-[16/10] bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md">
                        <img
                            src="/images/hero_lidar.jpg"
                            alt="Grid Infrastructure"
                            className="absolute inset-0 w-full h-full object-cover invert hue-rotate-180 brightness-75 opacity-80 group-hover:opacity-100 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                        <div className="absolute bottom-8 left-8">
                            <h4 className="text-xl font-black tracking-tight text-white">Grid Infrastructure</h4>
                            <p className="text-slate-300 font-medium">Insulator and transformer health audits.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 bg-slate-900 text-white">
                <div className="max-w-3xl mx-auto text-center px-8">
                    <h2 className="text-4xl font-black mb-6 tracking-tight">Scale Your Inspection Workflow</h2>
                    <p className="text-slate-400 text-lg mb-10 leading-relaxed font-medium">
                        Join the utilities already using GridScale Drones for AI-automated radiometric reporting.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="/quote" className="px-10 py-5 bg-blue-600 hover:bg-blue-700 font-black rounded-xl transition-all shadow-xl uppercase tracking-widest text-sm">
                            Schedule Audit
                        </a>
                        <button className="px-10 py-5 border-2 border-slate-700 hover:bg-slate-800 font-black rounded-xl transition-all uppercase tracking-widest text-sm">
                            Download Whitepaper
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}
