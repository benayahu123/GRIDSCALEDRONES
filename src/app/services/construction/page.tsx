import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Construction Monitoring & BIM Interaction | GridScale Drones',
    description: 'Automate site progress tracking with scheduled drone missions. Integrate high-res digital twins directly into your BIM workflows.',
};

export default function ConstructionPage() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/10">
            {/* Hero Section */}
            <section className="relative py-32 px-8 md:px-12 lg:px-24 bg-white border-b border-slate-100 overflow-hidden">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="max-w-4xl">
                        <h3 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-4">Vertical Specialization</h3>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter">
                            Real-Time <br />
                            <span className="text-blue-600">BIM Integration</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 leading-relaxed mb-12 max-w-2xl font-medium">
                            Close the gap between design and reality. Our automated construction monitoring tools provide daily progress insights and verifiable as-built data.
                        </p>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-emerald-600/5 rounded-[3rem] blur-2xl group-hover:bg-emerald-600/10 transition-all duration-700" />
                        <div className="relative aspect-[16/10] bg-slate-100 rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl">
                            <img
                                src="/images/hero_construction.jpg"
                                alt="Construction BIM Integration"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-24 px-8 md:px-12 lg:px-24 bg-white border-b border-slate-100">
                <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
                    {[
                        { title: "Progress Tracking", desc: "Daily orthomosaics and volume calculations for soil and material stockpiles." },
                        { title: "BIM Comparison", desc: "Overlay digital twins with Revit/Navisworks models to detect deviations instantly." },
                        { title: "Stakeholder Transparency", desc: "Live site links for remote project management and investor reporting." }
                    ].map((benefit, i) => (
                        <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm">
                            <h3 className="text-2xl font-black mb-4 tracking-tight">{benefit.title}</h3>
                            <p className="text-slate-500 font-medium leading-relaxed">{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Industry Stats */}
            <section className="py-24 px-8 md:px-12 lg:px-24 bg-slate-50">
                <div className="flex flex-col md:flex-row justify-between gap-12 text-center md:text-left max-w-7xl mx-auto">
                    {[
                        { val: "25%", label: "Reduction in rework" },
                        { val: "40%", label: "Faster site inspections" },
                        { val: "100%", label: "Digital traceability" }
                    ].map((stat, i) => (
                        <div key={i}>
                            <div className="text-6xl font-black text-blue-600 mb-2 tracking-tighter">{stat.val}</div>
                            <div className="text-slate-400 font-black uppercase tracking-widest text-xs">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
