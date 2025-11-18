import { BookOpen, GraduationCap, Heart, Users } from 'lucide-react';

const programs = [
  {
    icon: BookOpen,
    title: 'Tahfidz Al-Qur\'an',
    description: 'Program unggulan untuk menghafal Al-Qur\'an dengan metode talaqqi dan muraja\'ah yang terbukti efektif.',
    color: 'from-[#1E7A2F] to-[#2a9d43]',
  },
  {
    icon: GraduationCap,
    title: 'Pendidikan Formal',
    description: 'Kurikulum nasional terintegrasi dengan pendidikan agama Islam yang komprehensif dan bermutu.',
    color: 'from-[#2a9d43] to-[#1E7A2F]',
  },
  {
    icon: Heart,
    title: 'Pembinaan Akhlak',
    description: 'Membentuk karakter santri dengan nilai-nilai akhlakul karimah dalam kehidupan sehari-hari.',
    color: 'from-[#FFC400] to-[#F6C300]',
  },
  {
    icon: Users,
    title: 'Kegiatan Sosial',
    description: 'Mengembangkan kepedulian sosial melalui berbagai kegiatan pengabdian kepada masyarakat.',
    color: 'from-[#F6C300] to-[#FFC400]',
  },
];

export default function Programs() {
  return (
    <section id="program" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
            Program Unggulan Kami
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Beragam program berkualitas untuk mengembangkan potensi santri secara optimal
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-b from-white to-[#FAFBF9] rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#1B2B1A] mb-3">
                  {program.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {program.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
