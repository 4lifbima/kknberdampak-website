"use client";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { label: "Beranda", href: "#" },
        { label: "Tentang Kami", href: "#about" },
        { label: "Program", href: "#programs" },
        { label: "Testimoni", href: "#testimonials" },
        { label: "Tim", href: "#team" },
    ];

    const socialLinks = [
        { icon: "mdi:instagram", href: "#", label: "Instagram" },
        { icon: "mdi:twitter", href: "#", label: "Twitter" },
        { icon: "mdi:youtube", href: "#", label: "YouTube" },
        { icon: "mdi:linkedin", href: "#", label: "LinkedIn" },
    ];

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        if (href === "#") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <footer id="footer" className="pt-16 pb-8 bg-[var(--bg-secondary)] border-t border-[var(--border)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 text-xl font-bold mb-4 text-primary">
                            <iconify-icon icon="solar:star-bold-duotone" width="28"></iconify-icon>
                            <span>KKN BERDAMPAK</span>
                        </div>
                        <p className="text-sm mb-6 text-[var(--text-secondary)]">
                            Transformasi pengabdian menjadi aksi nyata yang berkelanjutan.
                            Bersama membangun Indonesia yang lebih baik.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110 bg-[var(--bg-card)] border border-[var(--border)]"
                                    aria-label={social.label}
                                >
                                    <iconify-icon icon={social.icon} width="20" className="text-[var(--text-secondary)]"></iconify-icon>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4 text-[var(--text-primary)]">Navigasi</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link.href)}
                                        className="text-sm transition-colors hover:text-primary text-[var(--text-secondary)]"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Program */}
                    <div>
                        <h3 className="font-semibold mb-4 text-[var(--text-primary)]">Program</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")} className="text-sm text-[var(--text-secondary)] hover:text-primary transition-colors">
                                    Pendidikan Digital
                                </a>
                            </li>
                            <li>
                                <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")} className="text-sm text-[var(--text-secondary)] hover:text-primary transition-colors">
                                    Kesehatan Masyarakat
                                </a>
                            </li>
                            <li>
                                <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")} className="text-sm text-[var(--text-secondary)] hover:text-primary transition-colors">
                                    Pemberdayaan UMKM
                                </a>
                            </li>
                            <li>
                                <a href="#programs" onClick={(e) => handleNavClick(e, "#programs")} className="text-sm text-[var(--text-secondary)] hover:text-primary transition-colors">
                                    Lingkungan Hijau
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold mb-4 text-[var(--text-primary)]">Kontak</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <iconify-icon icon="solar:map-point-bold-duotone" width="20" className="text-primary mt-0.5 flex-shrink-0"></iconify-icon>
                                <span className="text-sm text-[var(--text-secondary)]">
                                    Jl. Kampus Raya No. 1<br />Kota Pendidikan, Indonesia
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <iconify-icon icon="solar:phone-bold-duotone" width="20" className="text-primary flex-shrink-0"></iconify-icon>
                                <span className="text-sm text-[var(--text-secondary)]">
                                    +62 812 3456 7890
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <iconify-icon icon="solar:letter-bold-duotone" width="20" className="text-primary flex-shrink-0"></iconify-icon>
                                <span className="text-sm text-[var(--text-secondary)]">
                                    info@kknberdampak.id
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-[var(--border)]">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-[var(--text-muted)]">
                            © {currentYear} KKN BERDAMPAK. Hak Cipta Dilindungi.
                        </p>
                        <div className="flex gap-6">
                            <a href="#" className="text-sm hover:underline text-[var(--text-muted)]">
                                Kebijakan Privasi
                            </a>
                            <a href="#" className="text-sm hover:underline text-[var(--text-muted)]">
                                Syarat & Ketentuan
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
