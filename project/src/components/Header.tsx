import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onDonateClick: () => void;
}

export default function Header({ onDonateClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Tentang', href: '#tentang' },
    { label: 'Program', href: '#program' },
    { label: 'Penerimaan', href: '#penerimaan' },
    { label: 'Donasi', href: '#donasi' },
    { label: 'Kegiatan', href: '#kegiatan' },
    { label: 'Kontak', href: '#kontak' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full overflow-hidden shadow-lg">
              <img src="/rqbc.jpeg" alt="Binar Cahaya Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1B2B1A]">Rumah Qur'an</h1>
              <p className="text-xs text-gray-600">Binar Cahaya</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#1B2B1A] hover:text-[#1E7A2F] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a href="/admin/login" className="text-sm font-medium text-gray-500 hover:text-gray-700">Admin</a>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onDonateClick}
              className="hidden md:block px-6 py-2.5 bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Wakaf Sekarang
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#1B2B1A]"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 text-sm font-medium text-[#1B2B1A] hover:text-[#1E7A2F] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                onDonateClick();
                setMobileMenuOpen(false);
              }}
              className="w-full mt-4 px-6 py-2.5 bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] font-semibold rounded-full"
            >
              Wakaf 
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
