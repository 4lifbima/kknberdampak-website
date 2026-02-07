"use client";

import { useLayout } from "./ClientLayout";

export default function Hero() {
    const { openModal } = useLayout();

    const scrollToPrograms = () => {
        document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Decorations */}
            <div className="hero-blob w-96 h-96 -top-20 -left-48 bg-primary"></div>
            <div className="hero-blob w-80 h-80 bottom-20 -right-40 bg-primary-light"></div>
            <div className="hero-blob w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary"></div>

            <div className="max-w-7xl mx-auto px-6 py-20 text-center relative z-10">
                {/* Label */}
                <div className="section-label mx-auto w-fit mb-6 fade-up">
                    <iconify-icon icon="solar:star-bold-duotone" width="16"></iconify-icon>
                    <span>Program Pengabdian Masyarakat</span>
                </div>

                {/* Headline */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 fade-up text-[var(--text-primary)]">
                    KKN BERDAMPAK:{" "}
                    <span className="text-primary">Mengabdi untuk Negeri,</span>
                    <br />
                    Berdampak untuk Masyarakat
                </h1>

                {/* Subheadline */}
                <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 fade-up text-[var(--text-secondary)]">
                    Transformasi pengabdian menjadi aksi nyata yang berkelanjutan.
                    Bergabung bersama kami menciptakan perubahan positif di masyarakat.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center fade-up">
                    <button onClick={openModal} className="btn-primary">
                        <span>Daftar Sekarang</span>
                        <iconify-icon icon="solar:arrow-right-linear" width="18"></iconify-icon>
                    </button>
                    <button onClick={scrollToPrograms} className="btn-secondary">
                        <iconify-icon icon="solar:eye-linear" width="18"></iconify-icon>
                        <span>Lihat Program</span>
                    </button>
                </div>

                {/* Stats Preview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 fade-up">
                    {[
                        { value: "500+", label: "Mahasiswa" },
                        { value: "50+", label: "Desa" },
                        { value: "10K+", label: "Masyarakat" },
                        { value: "100+", label: "Proyek" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                            <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
