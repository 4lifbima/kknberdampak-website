"use client";

import { useState } from "react";
import { useLayout } from "./ClientLayout";

export default function Header() {
    const { isDark, toggleTheme, openModal } = useLayout();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: "#about", label: "Tentang" },
        { href: "#programs", label: "Program" },
        { href: "#impact", label: "Dampak" },
        { href: "#testimonials", label: "Testimoni" },
        { href: "#team", label: "Tim" },
    ];

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 glass">
                <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 text-xl font-bold text-primary">
                        <iconify-icon icon="solar:star-bold-duotone" width="28"></iconify-icon>
                        <span>KKN BERDAMPAK</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="nav-link"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-4">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className={`toggle-wrapper ${isDark ? "active" : ""}`}
                            aria-label="Toggle theme"
                        >
                            <div className="toggle-knob">
                                <iconify-icon
                                    icon={isDark ? "solar:moon-bold" : "solar:sun-bold"}
                                    width="14"
                                    className={isDark ? "text-primary" : "text-amber-500"}
                                ></iconify-icon>
                            </div>
                        </button>

                        {/* CTA Button - Desktop */}
                        <button onClick={openModal} className="btn-primary hidden md:flex">
                            <span>Daftar Sekarang</span>
                            <iconify-icon icon="solar:arrow-right-linear" width="18"></iconify-icon>
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="md:hidden p-2"
                            aria-label="Buka menu"
                        >
                            <iconify-icon icon="solar:hamburger-menu-linear" width="24" className="text-[var(--text-primary)]"></iconify-icon>
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
                <div className="flex justify-between items-center mb-8">
                    <span className="text-xl font-bold text-primary">KKN BERDAMPAK</span>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="p-2"
                        aria-label="Tutup menu"
                    >
                        <iconify-icon icon="solar:close-circle-linear" width="28" className="text-[var(--text-primary)]"></iconify-icon>
                    </button>
                </div>
                <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="text-lg font-medium py-3 border-b border-[var(--border)] text-[var(--text-primary)]"
                        >
                            {link.label}
                        </a>
                    ))}
                    <button onClick={() => { openModal(); setIsMobileMenuOpen(false); }} className="btn-primary mt-4 justify-center">
                        <span>Daftar Sekarang</span>
                        <iconify-icon icon="solar:arrow-right-linear" width="18"></iconify-icon>
                    </button>
                </nav>
            </div>
        </>
    );
}
