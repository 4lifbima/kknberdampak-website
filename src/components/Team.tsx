"use client";

export default function Team() {
    const teamMembers = [
        {
            name: "Dr. Ahmad Fauzi, M.Pd.",
            role: "Dosen Pembimbing Utama",
            institution: "Fakultas Keguruan",
            initials: "AF",
            color: "bg-primary"
        },
        {
            name: "Dr. Siti Nurhaliza, M.Sc.",
            role: "Dosen Pembimbing Lapangan",
            institution: "Fakultas Teknik",
            initials: "SN",
            color: "bg-red-500"
        },
        {
            name: "Muhammad Rizky",
            role: "Koordinator Mahasiswa",
            institution: "Teknik Informatika 2022",
            initials: "MR",
            color: "bg-green-500"
        },
        {
            name: "Dewi Kartika",
            role: "Sekretaris Program",
            institution: "Ilmu Komunikasi 2022",
            initials: "DK",
            color: "bg-amber-500"
        },
        {
            name: "Budi Santoso",
            role: "Koordinator Lapangan",
            institution: "Kesehatan Masyarakat 2022",
            initials: "BS",
            color: "bg-blue-500"
        },
        {
            name: "Putri Ayu Lestari",
            role: "Koordinator Humas",
            institution: "Manajemen 2022",
            initials: "PA",
            color: "bg-purple-500"
        },
        {
            name: "Agus Prasetyo",
            role: "Koordinator Dokumentasi",
            institution: "DKV 2022",
            initials: "AP",
            color: "bg-teal-500"
        },
        {
            name: "Rina Melati",
            role: "Koordinator Logistik",
            institution: "Akuntansi 2022",
            initials: "RM",
            color: "bg-orange-500"
        }
    ];

    return (
        <section id="team" className="py-24 bg-[var(--bg-secondary)]">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="section-label mx-auto w-fit fade-up">
                        <iconify-icon icon="solar:users-group-rounded-bold-duotone" width="16"></iconify-icon>
                        <span>Tim Kami</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-4 fade-up text-[var(--text-primary)]">
                        Dibalik <span className="text-primary">Kesuksesan</span> Program
                    </h2>
                    <p className="max-w-2xl mx-auto fade-up text-[var(--text-secondary)]">
                        Tim yang berdedikasi untuk memastikan setiap program berjalan dengan
                        sukses dan berdampak nyata bagi masyarakat.
                    </p>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="glass-card p-6 fade-up">
                            <div className="flex items-center gap-4">
                                <div className={`team-avatar ${member.color}`}>
                                    {member.initials}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold truncate text-[var(--text-primary)]">
                                        {member.name}
                                    </h3>
                                    <p className="text-sm truncate text-primary">
                                        {member.role}
                                    </p>
                                    <p className="text-xs truncate text-[var(--text-muted)]">
                                        {member.institution}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
