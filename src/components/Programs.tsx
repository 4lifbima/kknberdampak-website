"use client";

export default function Programs() {
    const programs = [
        {
            icon: "solar:laptop-bold-duotone",
            title: "Pendidikan Digital",
            description: "Literasi digital dan pelatihan teknologi untuk masyarakat desa",
            color: "text-primary",
            bgColor: "bg-primary/10"
        },
        {
            icon: "solar:heart-pulse-bold-duotone",
            title: "Kesehatan Masyarakat",
            description: "Penyuluhan dan pelayanan kesehatan untuk meningkatkan kualitas hidup",
            color: "text-red-500",
            bgColor: "bg-red-500/10"
        },
        {
            icon: "solar:shop-bold-duotone",
            title: "Pemberdayaan UMKM",
            description: "Pendampingan dan pengembangan usaha mikro dan kecil menengah",
            color: "text-amber-500",
            bgColor: "bg-amber-500/10"
        },
        {
            icon: "solar:leaf-bold-duotone",
            title: "Lingkungan Hijau",
            description: "Konservasi lingkungan dan pengelolaan sampah berkelanjutan",
            color: "text-green-500",
            bgColor: "bg-green-500/10"
        },
        {
            icon: "solar:buildings-3-bold-duotone",
            title: "Infrastruktur Desa",
            description: "Pembangunan dan perbaikan fasilitas umum masyarakat",
            color: "text-blue-500",
            bgColor: "bg-blue-500/10"
        },
        {
            icon: "solar:palette-bold-duotone",
            title: "Budaya & Pariwisata",
            description: "Pelestarian budaya lokal dan pengembangan potensi wisata",
            color: "text-purple-500",
            bgColor: "bg-purple-500/10"
        }
    ];

    return (
        <section id="programs" className="py-24 bg-[var(--bg)]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="section-label mx-auto w-fit fade-up">
                        <iconify-icon icon="solar:widget-bold-duotone" width="16"></iconify-icon>
                        <span>Program Unggulan</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-4 fade-up text-[var(--text-primary)]">
                        Program <span className="text-primary">Pengabdian</span> Kami
                    </h2>
                    <p className="max-w-2xl mx-auto fade-up text-[var(--text-secondary)]">
                        Berbagai program yang dirancang untuk menjawab kebutuhan masyarakat
                        dan menciptakan dampak positif yang berkelanjutan.
                    </p>
                </div>

                {/* Programs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programs.map((program, index) => (
                        <div key={index} className="glass-card p-6 fade-up group">
                            <div className={`program-icon mb-4 ${program.bgColor}`}>
                                <iconify-icon icon={program.icon} width="28" className={program.color}></iconify-icon>
                            </div>
                            <h3 className="text-lg font-semibold mb-2 text-[var(--text-primary)]">
                                {program.title}
                            </h3>
                            <p className="text-sm mb-4 text-[var(--text-secondary)]">
                                {program.description}
                            </p>
                            <a
                                href="#"
                                className={`inline-flex items-center gap-1 text-sm font-medium transition-all group-hover:gap-2 ${program.color}`}
                            >
                                <span>Pelajari</span>
                                <iconify-icon icon="solar:arrow-right-linear" width="16"></iconify-icon>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
