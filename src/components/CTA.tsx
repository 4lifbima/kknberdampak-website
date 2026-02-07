"use client";

import { useLayout } from "./ClientLayout";

export default function CTA() {
    const { openModal } = useLayout();

    const scrollToContact = () => {
        document.querySelector("#footer")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="py-24 bg-[var(--bg)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="rounded-3xl p-10 md:p-16 text-center fade-up bg-primary">
                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center bg-white/20">
                        <iconify-icon icon="solar:rocket-2-bold-duotone" width="32" className="text-white"></iconify-icon>
                    </div>

                    {/* Headline */}
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                        Siap Menjadi Agen Perubahan?
                    </h2>

                    {/* Description */}
                    <p className="text-lg max-w-2xl mx-auto mb-8 text-white/90">
                        Bergabunglah dengan KKN BERDAMPAK dan jadilah bagian dari gerakan
                        pengabdian masyarakat yang transformatif dan berkelanjutan.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={openModal}
                            className="px-8 py-3 rounded-xl font-semibold transition-all hover:scale-105 flex items-center justify-center gap-2 bg-white text-primary"
                        >
                            <span>Daftar Sekarang</span>
                            <iconify-icon icon="solar:arrow-right-linear" width="18"></iconify-icon>
                        </button>
                        <button
                            onClick={scrollToContact}
                            className="px-8 py-3 rounded-xl font-semibold transition-all hover:scale-105 flex items-center justify-center gap-2 bg-transparent text-white border-2 border-white/50"
                        >
                            <iconify-icon icon="solar:phone-calling-linear" width="18"></iconify-icon>
                            <span>Hubungi Kami</span>
                        </button>
                    </div>

                    {/* Trust indicators */}
                    <div className="flex flex-wrap justify-center gap-6 mt-10 text-white/80">
                        <div className="flex items-center gap-2 text-sm">
                            <iconify-icon icon="solar:check-circle-bold" width="18"></iconify-icon>
                            <span>Gratis Pendaftaran</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <iconify-icon icon="solar:check-circle-bold" width="18"></iconify-icon>
                            <span>Sertifikat Resmi</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <iconify-icon icon="solar:check-circle-bold" width="18"></iconify-icon>
                            <span>Bimbingan Dosen</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
