"use client";

import { useEffect, useState, useRef } from "react";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [isVisible, target]);

    return (
        <span ref={ref} className="stat-number">
            {count.toLocaleString()}{suffix}
        </span>
    );
}

export default function Impact() {
    const stats = [
        {
            icon: "solar:academic-cap-bold-duotone",
            value: 500,
            suffix: "+",
            label: "Mahasiswa Terlibat",
            description: "Dari berbagai universitas"
        },
        {
            icon: "solar:home-smile-bold-duotone",
            value: 50,
            suffix: "+",
            label: "Desa Dampingan",
            description: "Tersebar di Indonesia"
        },
        {
            icon: "solar:users-group-rounded-bold-duotone",
            value: 10000,
            suffix: "+",
            label: "Masyarakat Terbantu",
            description: "Merasakan manfaat"
        },
        {
            icon: "solar:document-text-bold-duotone",
            value: 100,
            suffix: "+",
            label: "Proyek Selesai",
            description: "Berhasil diimplementasi"
        }
    ];

    return (
        <section id="impact" className="py-24 bg-[var(--bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="section-label mx-auto w-fit fade-up">
                        <iconify-icon icon="solar:chart-2-bold-duotone" width="16"></iconify-icon>
                        <span>Dampak Kami</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-4 fade-up text-[var(--text-primary)]">
                        Kontribusi <span className="text-primary">Nyata</span> untuk Masyarakat
                    </h2>
                    <p className="max-w-2xl mx-auto fade-up text-[var(--text-secondary)]">
                        Angka-angka yang membuktikan komitmen kami dalam menciptakan
                        perubahan positif di masyarakat.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="glass-card p-6 text-center fade-up">
                            <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-primary/10">
                                <iconify-icon icon={stat.icon} width="32" className="text-primary"></iconify-icon>
                            </div>
                            <div className="mb-1">
                                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                            </div>
                            <h3 className="font-semibold mb-1 text-[var(--text-primary)]">
                                {stat.label}
                            </h3>
                            <p className="text-xs text-[var(--text-muted)]">
                                {stat.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
