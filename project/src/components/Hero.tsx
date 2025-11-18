import { ArrowRight, BookOpen, Users } from 'lucide-react';

interface HeroProps {
  onRegisterClick: () => void;
  onDonateClick: () => void;
}

export default function Hero({ onRegisterClick, onDonateClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAFBF9] to-white">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#FFC400] via-[#FFC400]/50 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-32 bg-gradient-to-b from-[#FFC400] to-transparent"
            style={{
              left: `${(i * 5)}%`,
              top: '20%',
              transform: `rotate(${i * 18}deg)`,
              transformOrigin: 'center 400px',
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-block mb-4 px-4 py-2 bg-[#1E7A2F]/10 rounded-full">
              <span className="text-sm font-medium text-[#1E7A2F]">
                ✨ Tahun Ajaran 2025/2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1B2B1A] leading-tight mb-6">
              Mendidik dengan{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43]">
                Cahaya Qur'an
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-xl">
              Membangun generasi Qur'ani yang berakhlak mulia, cerdas, dan bermanfaat bagi umat melalui pendidikan berbasis Al-Qur'an dan nilai-nilai Islam.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onRegisterClick}
                className="group px-8 py-4 bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Daftar Sekarang — Tempat Terbatas</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onDonateClick}
                className="px-8 py-4 bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-200"
              >
                Bantu Sekarang
              </button>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start space-x-2 mb-2">
                  <Users className="text-[#1E7A2F]" size={24} />
                  <span className="text-3xl font-bold text-[#1B2B1A]">500+</span>
                </div>
                <p className="text-sm text-gray-600">Santri Aktif</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start space-x-2 mb-2">
                  <BookOpen className="text-[#1E7A2F]" size={24} />
                  <span className="text-3xl font-bold text-[#1B2B1A]">15+</span>
                </div>
                <p className="text-sm text-gray-600">Tahun Berpengalaman</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#FFC400] to-[#F6C300] rounded-full blur-3xl opacity-50" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-[#1E7A2F] to-[#2a9d43] rounded-full blur-3xl opacity-30" />

              <div id="yayasan" className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="w-full aspect-square bg-gradient-to-br from-[#1E7A2F]/10 to-[#FFC400]/10 rounded-2xl flex items-center justify-center mb-6">
                  <img src="/RQBC1.png" alt="RQBC" className="w-48 h-48 object-contain" />
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold text-[#1B2B1A] mb-2">
                    Yayasan Rumah Qur'an
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Menerangi Masa Depan dengan Ilmu dan Iman
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </section>
  );
}
