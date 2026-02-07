"use client";

import { useState, useEffect, useRef, TouchEvent } from "react";

export default function Testimonials() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    const testimonials = [
        {
            quote: "Program KKN BERDAMPAK benar-benar mengubah cara pandang saya tentang pengabdian masyarakat. Saya belajar banyak hal yang tidak diajarkan di kampus.",
            name: "Anisa Rahma",
            role: "Mahasiswa Ilmu Komunikasi",
            university: "Universitas Indonesia"
        },
        {
            quote: "Berkat program pendampingan UMKM, usaha kami sekarang sudah go digital dan omzet meningkat 50%! Terima kasih KKN BERDAMPAK.",
            name: "Pak Sugeng",
            role: "Pemilik UMKM",
            location: "Desa Sukamaju, Jawa Barat"
        },
        {
            quote: "Kolaborasi dengan mahasiswa KKN sangat membantu kami dalam mengelola potensi wisata desa. Kunjungan wisatawan terus meningkat.",
            name: "Ibu Siti Aminah",
            role: "Kepala Pokdarwis",
            location: "Desa Pantai Indah, Yogyakarta"
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const handleTouchStart = (e: TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
        touchEndX.current = e.changedTouches[0].clientX;
        const diff = touchStartX.current - touchEndX.current;
        if (Math.abs(diff) > 50) {
            if (diff > 0) nextSlide();
            else prevSlide();
        }
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 6000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="testimonials" className="py-24 bg-[var(--bg)]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="section-label mx-auto w-fit fade-up">
                        <iconify-icon icon="solar:chat-round-dots-bold-duotone" width="16"></iconify-icon>
                        <span>Testimoni</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-4 fade-up text-[var(--text-primary)]">
                        Kata Mereka tentang <span className="text-primary">KKN BERDAMPAK</span>
                    </h2>
                    <p className="max-w-2xl mx-auto fade-up text-[var(--text-secondary)]">
                        Dengarkan pengalaman langsung dari mahasiswa dan masyarakat yang
                        telah merasakan manfaat program kami.
                    </p>
                </div>

                {/* Carousel */}
                <div
                    className="relative max-w-3xl mx-auto fade-up"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {testimonials.map((testimonial, index) => (
                                <div key={index} className="min-w-full px-4">
                                    <div className="glass-card p-8 md:p-10 text-center">
                                        {/* Quote Icon */}
                                        <div className="w-12 h-12 rounded-full mx-auto mb-6 flex items-center justify-center bg-primary/10">
                                            <iconify-icon icon="solar:quote-up-square-bold-duotone" width="24" className="text-primary"></iconify-icon>
                                        </div>

                                        {/* Quote Text */}
                                        <p className="text-lg md:text-xl mb-8 leading-relaxed text-[var(--text-primary)]">
                                            &ldquo;{testimonial.quote}&rdquo;
                                        </p>

                                        {/* Author */}
                                        <div>
                                            <div className="font-semibold text-[var(--text-primary)]">
                                                {testimonial.name}
                                            </div>
                                            <div className="text-sm text-primary">
                                                {testimonial.role}
                                            </div>
                                            <div className="text-xs mt-1 text-[var(--text-muted)]">
                                                {testimonial.university || testimonial.location}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-[var(--bg-card)] border border-[var(--border)]"
                        aria-label="Previous testimonial"
                    >
                        <iconify-icon icon="solar:arrow-left-linear" width="20" className="text-[var(--text-primary)]"></iconify-icon>
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 bg-[var(--bg-card)] border border-[var(--border)]"
                        aria-label="Next testimonial"
                    >
                        <iconify-icon icon="solar:arrow-right-linear" width="20" className="text-[var(--text-primary)]"></iconify-icon>
                    </button>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`carousel-dot ${index === currentSlide ? "active" : ""}`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
