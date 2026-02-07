"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import Header from "./Header";
import RegistrationModal from "./RegistrationModal";

interface LayoutContextType {
    isDark: boolean;
    toggleTheme: () => void;
    isModalOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
}

const LayoutContext = createContext<LayoutContextType | null>(null);

export function useLayout() {
    const context = useContext(LayoutContext);
    if (!context) throw new Error("useLayout must be used within ClientLayout");
    return context;
}

export default function ClientLayout({ children }: { children: ReactNode }) {
    const [isDark, setIsDark] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);
        setIsDark(shouldBeDark);
        document.documentElement.setAttribute("data-theme", shouldBeDark ? "dark" : "light");
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 400);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleTheme = () => {
        const newTheme = !isDark;
        setIsDark(newTheme);
        document.documentElement.setAttribute("data-theme", newTheme ? "dark" : "light");
        localStorage.setItem("theme", newTheme ? "dark" : "light");
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <LayoutContext.Provider
            value={{
                isDark,
                toggleTheme,
                isModalOpen,
                openModal: () => setIsModalOpen(true),
                closeModal: () => setIsModalOpen(false),
            }}
        >
            <Header />
            {children}
            <RegistrationModal />

            {/* Back to Top Button */}
            <button
                onClick={scrollToTop}
                className={`back-to-top ${showBackToTop ? "visible" : ""}`}
                aria-label="Kembali ke atas"
            >
                <iconify-icon icon="solar:arrow-up-linear" width="20"></iconify-icon>
            </button>
        </LayoutContext.Provider>
    );
}
