import { ArrowRight, Target, TrendingUp, Users } from 'lucide-react';

interface DonationSectionProps {
  onDonateClick: () => void;
}

const campaigns = [
  {
    title: 'Beasiswa Santri Dhuafa',
    target: 50000000,
    collected: 38500000,
    donors: 127,
    daysLeft: 15,
    image: 'gradient-1',
  },
  {
    title: 'Renovasi Asrama Santri',
    target: 75000000,
    collected: 52300000,
    donors: 94,
    daysLeft: 22,
    image: 'gradient-2',
  },
  {
    title: 'Perpustakaan Digital',
    target: 30000000,
    collected: 24800000,
    donors: 68,
    daysLeft: 8,
    image: 'gradient-3',
  },
];

export default function DonationSection({ onDonateClick }: DonationSectionProps) {
  return (
    <section id="donasi" className="py-20 bg-gradient-to-b from-white to-[#FAFBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
            Campaign Donasi Aktif
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mari bersama membangun masa depan santri dengan donasi Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign, index) => {
            const percentage = (campaign.collected / campaign.target) * 100;
            const gradients = [
              'from-[#1E7A2F] to-[#2a9d43]',
              'from-[#2a9d43] to-[#1E7A2F]',
              'from-[#FFC400] to-[#F6C300]',
            ];

            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
              >
                <div className={`h-48 bg-gradient-to-br ${gradients[index]} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16" />
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-x-20 translate-y-20" />
                  </div>
                  <Target className="text-white" size={64} />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1B2B1A] mb-4">
                    {campaign.title}
                  </h3>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Terkumpul</span>
                      <span className="font-semibold text-[#1E7A2F]">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${gradients[index]} rounded-full transition-all duration-500`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Target</span>
                      <span className="font-bold text-[#1B2B1A]">
                        Rp {(campaign.target / 1000000).toFixed(0)} juta
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Terkumpul</span>
                      <span className="font-bold text-[#1E7A2F]">
                        Rp {(campaign.collected / 1000000).toFixed(1)} juta
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-6 pb-6 border-b border-gray-100">
                    <div className="flex items-center space-x-1">
                      <Users size={16} />
                      <span>{campaign.donors} donatur</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp size={16} />
                      <span>{campaign.daysLeft} hari lagi</span>
                    </div>
                  </div>

                  <button
                    onClick={onDonateClick}
                    className="group w-full py-3 bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>Donasi Sekarang</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onDonateClick}
            className="inline-flex items-center space-x-2 text-[#1E7A2F] font-semibold hover:text-[#2a9d43] transition-colors"
          >
            <span>Lihat Semua Campaign</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
