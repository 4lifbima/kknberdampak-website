"use client";

import { useState } from "react";
import { useLayout } from "./ClientLayout";

export default function RegistrationModal() {
    const { isModalOpen, closeModal } = useLayout();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        nama: "",
        nim: "",
        email: "",
        universitas: "",
        jurusan: "",
        motivasi: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        alert("Pendaftaran berhasil! Tim kami akan menghubungi Anda segera.");
        setFormData({ nama: "", nim: "", email: "", universitas: "", jurusan: "", motivasi: "" });
        setIsSubmitting(false);
        closeModal();
    };

    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    };

    return (
        <div
            className={`modal-overlay ${isModalOpen ? "active" : ""}`}
            onClick={handleOverlayClick}
        >
            <div className="modal-content">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-[var(--text-primary)]">
                            Daftar KKN BERDAMPAK
                        </h2>
                        <p className="text-sm mt-1 text-[var(--text-secondary)]">
                            Isi formulir untuk bergabung dengan program
                        </p>
                    </div>
                    <button
                        onClick={closeModal}
                        className="p-1 transition-colors hover:opacity-70"
                        aria-label="Tutup modal"
                    >
                        <iconify-icon icon="solar:close-circle-linear" width="24" className="text-[var(--text-muted)]"></iconify-icon>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">
                                Nama Lengkap *
                            </label>
                            <input
                                type="text"
                                name="nama"
                                value={formData.nama}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Masukkan nama lengkap"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">
                                NIM *
                            </label>
                            <input
                                type="text"
                                name="nim"
                                value={formData.nim}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Nomor Induk Mahasiswa"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">
                            Email *
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="form-input"
                            placeholder="email@university.ac.id"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">
                                Universitas *
                            </label>
                            <input
                                type="text"
                                name="universitas"
                                value={formData.universitas}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Nama universitas"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">
                                Jurusan *
                            </label>
                            <input
                                type="text"
                                name="jurusan"
                                value={formData.jurusan}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Program studi"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">
                            Motivasi Bergabung
                        </label>
                        <textarea
                            name="motivasi"
                            value={formData.motivasi}
                            onChange={handleChange}
                            rows={3}
                            className="form-input resize-none"
                            placeholder="Ceritakan mengapa Anda ingin bergabung..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`btn-primary w-full justify-center ${isSubmitting ? "opacity-70" : ""}`}
                    >
                        {isSubmitting ? (
                            <>
                                <iconify-icon icon="solar:refresh-linear" width="18" className="animate-spin"></iconify-icon>
                                <span>Memproses...</span>
                            </>
                        ) : (
                            <>
                                <span>Kirim Pendaftaran</span>
                                <iconify-icon icon="solar:arrow-right-linear" width="18"></iconify-icon>
                            </>
                        )}
                    </button>

                    <p className="text-xs text-center text-[var(--text-muted)]">
                        Dengan mendaftar, Anda menyetujui syarat dan ketentuan yang berlaku.
                    </p>
                </form>
            </div>
        </div>
    );
}
