import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="kontak" className="bg-gradient-to-b from-[#1B2B1A] to-[#0f1810] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#1E7A2F] to-[#2a9d43] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                  <circle cx="20" cy="12" r="8" fill="#FFC400" opacity="0.8" />
                  <path d="M10 20 L20 15 L30 20 L30 32 L10 32 Z" fill="white" stroke="white" strokeWidth="1.5" />
                  <rect x="17" y="22" width="6" height="8" fill="#1E7A2F" rx="0.5" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold">Binar Cahaya</h3>
                <p className="text-sm text-gray-400">Rumah Qur'an</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Membangun generasi Qur'ani yang berakhlak mulia dan bermanfaat bagi umat.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Tautan Cepat</h4>
            <ul className="space-y-3">
              {['Tentang Kami', 'Program', 'Penerimaan', 'Donasi', 'Kegiatan'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '')}`}
                    className="text-gray-400 hover:text-[#FFC400] transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#FFC400] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  Jl. Pendidikan No. 123, Kota Malang, Jawa Timur 65141
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#FFC400] flex-shrink-0" />
                <span className="text-gray-400 text-sm">(0341) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#FFC400] flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@binarcahaya.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Ikuti Kami</h4>
            <div className="flex space-x-3 mb-6">
              {[
                { icon: Facebook, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Youtube, href: '#' },
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 hover:bg-[#FFC400] rounded-full flex items-center justify-center transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
            <p className="text-gray-400 text-sm">
              Dapatkan update terbaru tentang kegiatan dan program kami
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Yayasan Rumah Qur'an Binar Cahaya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
