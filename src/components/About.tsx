"use client";

export default function About() {
    const features = [
        {
            icon: "solar:lightbulb-bolt-bold-duotone",
            title: "Inovasi",
            description: "Menerapkan solusi kreatif dan teknologi terkini untuk menjawab tantangan masyarakat"
        },
        {
            icon: "solar:users-group-rounded-bold-duotone",
            title: "Kolaborasi",
            description: "Membangun kemitraan yang kuat antara mahasiswa, dosen, dan masyarakat"
        },
        {
            icon: "solar:leaf-bold-duotone",
            title: "Keberlanjutan",
            description: "Menciptakan program yang berdampak jangka panjang dan berkelanjutan"
        }
    ];

    return (
        <section id="about" className="py-24 bg-[var(--bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="section-label mx-auto w-fit fade-up">
                        <iconify-icon icon="solar:info-circle-bold-duotone" width="16"></iconify-icon>
                        <span>Tentang Kami</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-4 fade-up text-[var(--text-primary)]">
                        Mewujudkan <span className="text-primary">Pengabdian Bermakna</span>
                    </h2>
                    <p className="max-w-2xl mx-auto fade-up text-[var(--text-secondary)]">
                        KKN BERDAMPAK hadir sebagai wadah bagi mahasiswa untuk berkontribusi nyata
                        dalam pembangunan masyarakat melalui program-program yang terencana dan terukur.
                    </p>
                </div>

                {/* Vision & Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="glass-card p-8 fade-up">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10">
                                <iconify-icon icon="solar:eye-bold-duotone" width="24" className="text-primary"></iconify-icon>
                            </div>
                            <h3 className="text-xl font-semibold text-[var(--text-primary)]">Visi</h3>
                        </div>
                        <p className="text-[var(--text-secondary)]">
                            Menjadi program pengabdian masyarakat terdepan yang mampu menciptakan
                            perubahan positif dan berkelanjutan di setiap komunitas yang dijangkau.
                        </p>
                    </div>

                    <div className="glass-card p-8 fade-up">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10">
                                <iconify-icon icon="solar:target-bold-duotone" width="24" className="text-primary"></iconify-icon>
                            </div>
                            <h3 className="text-xl font-semibold text-[var(--text-primary)]">Misi</h3>
                        </div>
                        <ul className="space-y-2 text-[var(--text-secondary)]">
                            <li className="flex items-start gap-2">
                                <iconify-icon icon="solar:check-circle-bold" width="20" className="text-green-500 mt-0.5 flex-shrink-0"></iconify-icon>
                                <span>Mengembangkan program berbasis kebutuhan nyata masyarakat</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <iconify-icon icon="solar:check-circle-bold" width="20" className="text-green-500 mt-0.5 flex-shrink-0"></iconify-icon>
                                <span>Memberdayakan potensi lokal untuk kemandirian</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <iconify-icon icon="solar:check-circle-bold" width="20" className="text-green-500 mt-0.5 flex-shrink-0"></iconify-icon>
                                <span>Membangun kolaborasi yang inklusif dan berkelanjutan</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div key={index} className="glass-card p-6 text-center fade-up">
                            <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-primary/10">
                                <iconify-icon icon={feature.icon} width="28" className="text-primary"></iconify-icon>
                            </div>
                            <h3 className="text-lg font-semibold mb-2 text-[var(--text-primary)]">{feature.title}</h3>
                            <p className="text-sm text-[var(--text-secondary)]">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
