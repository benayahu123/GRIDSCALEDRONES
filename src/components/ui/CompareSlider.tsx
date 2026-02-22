"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function CompareSlider() {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleDrag = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
        if (!containerRef.current) return;

        const { left, width } = containerRef.current.getBoundingClientRect();
        let clientX = 0;

        if ('touches' in e) {
            clientX = e.touches[0].clientX;
        } else if ('clientX' in e) {
            clientX = e.clientX;
        }

        // Calculate percentage based on mouse position relative to container
        let percentage = ((clientX - left) / width) * 100;

        // Clamp between 0 and 100
        percentage = Math.max(0, Math.min(100, percentage));

        setSliderPosition(percentage);
    };

    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const handleMouseUp = () => setIsDragging(false);
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) handleDrag(e);
        };

        const handleTouchEnd = () => setIsDragging(false);
        const handleTouchMove = (e: TouchEvent) => {
            if (isDragging) handleDrag(e);
        };

        if (isDragging) {
            window.addEventListener("mouseup", handleMouseUp);
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("touchend", handleTouchEnd);
            window.addEventListener("touchmove", handleTouchMove, { passive: false });
        }

        return () => {
            window.removeEventListener("mouseup", handleMouseUp);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchend", handleTouchEnd);
            window.removeEventListener("touchmove", handleTouchMove);
        };
    }, [isDragging]);

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-video rounded-3xl overflow-hidden cursor-ew-resize select-none bg-slate-100 border border-slate-200 shadow-xl"
            onMouseDown={(e) => {
                setIsDragging(true);
                handleDrag(e);
            }}
            onTouchStart={(e) => {
                setIsDragging(true);
                handleDrag(e);
            }}
        >
            {/* Background Image (Base Image / Drone Photo) */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: 'url(/images/raw_drone_inspection.jpg)',
                }}
            >
                <div className="absolute top-6 right-6 px-4 py-2 bg-white/80 backdrop-blur text-slate-900 rounded-full font-bold text-sm border border-slate-200 shadow-sm">
                    RAW DRONE FOOTAGE
                </div>
            </div>

            {/* Overlay Image (Processed Digital Twin) */}
            <div
                className="absolute inset-0 bg-cover bg-center overflow-hidden"
                style={{
                    width: `${sliderPosition}%`,
                }}
            >
                {/* Inner image to counter dynamic width */}
                <div
                    className="absolute top-0 bottom-0 left-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        width: containerRef.current?.offsetWidth ? `${containerRef.current.offsetWidth}px` : '1000px',
                        backgroundImage: 'url(/images/digital_twin_point_cloud.jpg)',
                    }}
                >
                    <div className="absolute top-6 left-6 px-4 py-2 bg-blue-600 backdrop-blur text-white rounded-full font-bold text-sm border border-blue-400 shadow-lg">
                        SURVEY-GRADE DIGITAL TWIN
                    </div>
                </div>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-lg z-20 flex items-center justify-center transform -translate-x-1/2"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-slate-100 focus:outline-none hover:scale-110 transition-transform active:scale-95 text-blue-600 pointer-events-none">
                    <svg className="w-6 h-6 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
                </div>
            </div>
        </div>
    );
}
