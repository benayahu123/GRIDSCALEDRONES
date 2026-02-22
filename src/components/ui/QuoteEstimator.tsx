"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalculatorIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

export default function QuoteEstimator() {
    const [projectType, setProjectType] = useState("mapping");
    const [acreage, setAcreage] = useState(50);
    const [isCalculating, setIsCalculating] = useState(false);
    const [estimate, setEstimate] = useState<number | null>(null);

    const handleCalculate = () => {
        setIsCalculating(true);
        setEstimate(null);

        // Simulate calculation delay for dramatic effect
        setTimeout(() => {
            // Basic mock logic
            const baseRate = projectType === "mapping" ? 25 : 40;
            const total = baseRate * acreage + 500; // Base fee + per acre
            setEstimate(total);
            setIsCalculating(false);
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto rounded-3xl bg-white p-8 md:p-12 shadow-2xl border border-slate-200"
        >
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-50 rounded-xl">
                    <CalculatorIcon className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                    <h3 className="text-3xl font-bold text-slate-900 tracking-tight">
                        Instant Quote Estimator
                    </h3>
                </div>
            </div>

            <p className="text-slate-500 mb-8 border-b border-slate-100 pb-6">
                Select your project parameters to generate a preliminary cost estimate instantly. No commitment required.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Project Type</label>
                    <div className="relative">
                        <select
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                        >
                            <option value="mapping">Topographic Mapping (LiDAR)</option>
                            <option value="inspection">Thermal / Visual Inspection</option>
                            <option value="bims">BIM Integration & As-Builts</option>
                        </select>
                        {/* Custom dropdown arrow */}
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Acreage / Scope</label>
                    <div className="relative">
                        <input
                            type="number"
                            value={acreage}
                            onChange={(e) => setAcreage(Number(e.target.value))}
                            min={1}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium pl-6"
                        />
                        <div className="absolute inset-y-0 right-6 flex items-center text-slate-400 pointer-events-none font-medium">
                            Acres
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {!estimate ? (
                    <motion.button
                        key="calc-btn"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCalculate}
                        disabled={isCalculating}
                        className="w-full py-5 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-lg text-white transition-all shadow-lg shadow-blue-500/10 flex items-center justify-center gap-3 disabled:opacity-70"
                    >
                        {isCalculating ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing Data...
                            </>
                        ) : (
                            "Generate Lead-Gen Estimate"
                        )}
                    </motion.button>
                ) : (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full p-6 bg-slate-50 border border-slate-200 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6"
                    >
                        <div className="flex items-center gap-4">
                            <CheckCircleIcon className="w-12 h-12 text-blue-600" />
                            <div>
                                <p className="text-slate-500 text-sm font-medium">Estimated Project Cost</p>
                                <p className="text-4xl font-extrabold text-slate-900">${estimate.toLocaleString()}</p>
                            </div>
                        </div>

                        <button className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-xl">
                            Request Formal Proposal
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
