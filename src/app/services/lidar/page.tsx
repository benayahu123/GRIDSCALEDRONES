import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Survey-Grade LiDAR Services | GridScale Drones',
    description: 'High-precision aerial LiDAR surveying for terrain mapping, utility corridor inspections, and dense vegetation penetration.',
};

export default function LidarPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/10">
            {/* Hero Section */}
            <section className="relative py-32 px-8 md:px-12 lg:px-24 bg-white border-b border-slate-100 overflow-hidden">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="max-w-4xl">
                        <h3 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-4">Core Technology</h3>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter">
                            The Science of<br />
                            <span className="text-blue-600">Survey-Grade LiDAR</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 leading-relaxed mb-12 max-w-2xl font-medium">
                            Capturing the world in 3D with centimeter-level accuracy. Our LiDAR arrays penetrate thick canopy and deliver dense point clouds for the most demanding engineering projects.
                        </p>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-blue-600/5 rounded-[3rem] blur-2xl group-hover:bg-blue-600/10 transition-all duration-700" />
                        <div className="relative aspect-[16/10] bg-slate-100 rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl">
                            <img
                                src="/images/hero_lidar.jpg"
                                alt="Industrial LiDAR Survey"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24 px-8 md:px-12 lg:px-24 bg-slate-50">
                <div className="grid md:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                    <div>
                        <h2 className="text-4xl font-black mb-6 tracking-tight">Why LiDAR?</h2>
                        <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                            Unlike traditional photogrammetry, LiDAR (Light Detection and Ranging) is an active sensor that works in low light and can see "between the leaves" of dense forests.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "1,000,000+ points per second capture rate",
                                "Sub-3cm absolute accuracy",
                                "Multiple return capability for ground classification",
                                "Active sensor technology for precision modeling"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                                    <span className="text-slate-700 font-bold text-sm uppercase tracking-wide">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl">
                        <div className="aspect-video bg-slate-100 rounded-xl overflow-hidden relative flex items-center justify-center">
                            <div className="text-blue-600/5 text-9xl font-black select-none">LiDAR</div>
                            <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent flex flex-col justify-end p-6">
                                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-1">DATA EXAMPLE</span>
                                <span className="text-xl font-black text-slate-900">Terrain Classification Matrix</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-8 text-center bg-blue-600 text-white font-sans">
                <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Need Precision Data?</h2>
                <a href="/quote" className="inline-block px-12 py-6 bg-white text-blue-600 font-black rounded-xl text-lg hover:bg-slate-50 transition-all active:scale-95 shadow-2xl uppercase tracking-widest">
                    Request LiDAR Quote
                </a>
            </section>
        </main>
    );
}
