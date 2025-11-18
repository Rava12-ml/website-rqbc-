import { Calendar, MapPin, Users } from 'lucide-react';

const activities = [
  {
    title: 'Wisuda Tahfidz 30 Juz',
    date: '15 Januari 2025',
    location: 'Aula Utama',
    participants: 24,
    image: 'from-[#1E7A2F] to-[#2a9d43]',
    category: 'Wisuda',
  },
  {
    title: 'Bakti Sosial Ramadhan',
    date: '10 Maret 2025',
    location: 'Desa Binaan',
    participants: 150,
    image: 'from-[#2a9d43] to-[#1E7A2F]',
    category: 'Sosial',
  },
  {
    title: 'Pesantren Kilat',
    date: '20 Maret 2025',
    location: 'Komplek Yayasan',
    participants: 200,
    image: 'from-[#FFC400] to-[#F6C300]',
    category: 'Pendidikan',
  },
  {
    title: 'Gathering Wali Santri',
    date: '5 Februari 2025',
    location: 'Aula Utama',
    participants: 300,
    image: 'from-[#1E7A2F] to-[#FFC400]',
    category: 'Gathering',
  },
];

export default function Activities() {
  return (
    <section id="kegiatan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
            Kegiatan Mendatang
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ikuti berbagai kegiatan inspiratif dan edukatif yang kami selenggarakan
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2"
            >
              <div className={`h-48 bg-gradient-to-br ${activity.image} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Calendar className="text-white opacity-20" size={80} />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#1B2B1A]">
                    {activity.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-[#1B2B1A] mb-4 line-clamp-2">
                  {activity.title}
                </h3>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-[#1E7A2F]" />
                    <span>{activity.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-[#1E7A2F]" />
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-[#1E7A2F]" />
                    <span>{activity.participants} peserta</span>
                  </div>
                </div>

                <button className="mt-6 w-full py-2.5 border-2 border-[#1E7A2F] text-[#1E7A2F] font-semibold rounded-xl hover:bg-[#1E7A2F] hover:text-white transition-colors duration-200">
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
