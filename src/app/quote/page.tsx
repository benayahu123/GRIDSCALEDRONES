"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircleIcon,
    PaperAirplaneIcon,
    MapPinIcon,
    BuildingOfficeIcon,
    CalendarIcon
} from "@heroicons/react/24/outline";

export default function QuotePage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSubmitted(true);
        }, 1500);
    };

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/10 py-20 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header Area */}
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900 mb-6"
                    >
                        Request an <span className="text-blue-600">Inspection Quote</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-500 max-w-2xl mx-auto font-medium"
                    >
                        Provide your project specifications below. Our operations team will review your requirements and provide a technical proposal within 24 hours.
                    </motion.p>
                </div>

                <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-200"
                        >
                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Contact Info Section */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400">Full Name</label>
                                        <div className="relative">
                                            <input required type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 pl-12 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all outline-none" />
                                            <BuildingOfficeIcon className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400">Work Email</label>
                                        <div className="relative">
                                            <input required type="email" placeholder="john@company.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 pl-12 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all outline-none" />
                                            <PaperAirplaneIcon className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400">Company Name</label>
                                        <input required type="text" placeholder="Industrial Corp" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400">Service Required</label>
                                        <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all outline-none appearance-none">
                                            <option value="lidar">Survey-Grade LiDAR</option>
                                            <option value="bim">BIM / Construction Monitoring</option>
                                            <option value="thermal">Utility Thermal Audits</option>
                                            <option value="transmission">Transmission Line Patrols</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Project Details Section */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400">Project Location</label>
                                        <div className="relative">
                                            <input required type="text" placeholder="City, State / Site Coordinates" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 pl-12 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all outline-none" />
                                            <MapPinIcon className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400">Est. Start Date</label>
                                        <div className="relative">
                                            <input required type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 pl-12 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all outline-none" />
                                            <CalendarIcon className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Project Scope & Details</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Describe the survey area, safety requirements, and desired deliverables (e.g. 3D Cloud, CAD, TIFF)..."
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all outline-none resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    disabled={isLoading}
                                    className="w-full py-5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-black rounded-xl text-lg transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest"
                                >
                                    {isLoading ? (
                                        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>Submit Request Portfolio</>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-3xl p-12 md:p-20 text-center shadow-2xl border border-slate-200"
                        >
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                                <CheckCircleIcon className="w-12 h-12 text-green-600" />
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Request Received</h2>
                            <p className="text-slate-500 text-lg mb-12 font-medium">
                                Thank you. One of our Senior Operations Managers will review your project details and contact you shortly to finalize the technical scope.
                            </p>
                            <button
                                onClick={() => window.location.href = '/'}
                                className="px-10 py-4 border-2 border-slate-200 hover:bg-slate-50 rounded-xl font-black text-slate-900 transition-all active:scale-95 uppercase tracking-widest text-xs"
                            >
                                Return to Command Center
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}
