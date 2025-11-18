import { useState } from 'react';
import { X, CreditCard, Wallet, Building, CheckCircle, Download } from 'lucide-react';

interface DonationModalProps {
  onClose: () => void;
}

const quickAmounts = [50000, 100000, 250000, 500000, 1000000, 2500000];

export default function DonationModal({ onClose }: DonationModalProps) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');

  const handleAmountSelect = (value: number) => {
    setAmount(value);
    setCustomAmount('');
  };

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value);
    setAmount(null);
  };

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  const selectedAmount = amount || parseInt(customAmount) || 0;

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#1B2B1A] mb-4">
                Pilih Nominal Donasi
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => handleAmountSelect(amt)}
                    className={`py-4 px-4 rounded-xl font-semibold transition-all ${
                      amount === amt
                        ? 'bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {formatRupiah(amt)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Atau Masukkan Nominal Lain
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                  Rp
                </span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => handleCustomAmount(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                  placeholder="100.000"
                />
              </div>
            </div>

            {selectedAmount > 0 && (
              <div className="bg-gradient-to-r from-[#FFC400]/10 to-[#F6C300]/10 border border-[#FFC400]/30 rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-1">Total Donasi</p>
                <p className="text-2xl font-bold text-[#1B2B1A]">
                  {formatRupiah(selectedAmount)}
                </p>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#1B2B1A] mb-4">
                Data Donatur
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                    placeholder="08xx xxxx xxxx"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#1B2B1A] mb-4">
                Pilih Metode Pembayaran
              </h3>
              <div className="space-y-3">
                {[
                  { id: 'transfer', name: 'Transfer Bank', icon: Building },
                  { id: 'ewallet', name: 'E-Wallet', icon: Wallet },
                  { id: 'card', name: 'Kartu Kredit/Debit', icon: CreditCard },
                ].map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`w-full flex items-center space-x-4 p-4 rounded-xl border-2 transition-all ${
                        paymentMethod === method.id
                          ? 'border-[#1E7A2F] bg-[#1E7A2F]/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        paymentMethod === method.id
                          ? 'bg-gradient-to-br from-[#1E7A2F] to-[#2a9d43]'
                          : 'bg-gray-100'
                      }`}>
                        <Icon className={paymentMethod === method.id ? 'text-white' : 'text-gray-600'} size={24} />
                      </div>
                      <span className="font-semibold text-[#1B2B1A]">{method.name}</span>
                      {paymentMethod === method.id && (
                        <CheckCircle className="text-[#1E7A2F] ml-auto" size={24} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-2">Ringkasan Donasi</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nominal</span>
                  <span className="font-semibold text-[#1B2B1A]">
                    {formatRupiah(selectedAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Biaya Admin</span>
                  <span className="font-semibold text-[#1B2B1A]">Rp 0</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between">
                  <span className="font-bold text-[#1B2B1A]">Total</span>
                  <span className="font-bold text-[#1E7A2F]">
                    {formatRupiah(selectedAmount)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#FFC400] to-[#F6C300] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-white" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-[#1B2B1A] mb-4">
              Donasi Berhasil!
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Terima kasih atas donasi Anda. Bukti donasi telah dikirim ke email Anda.
            </p>
            <div className="bg-gradient-to-r from-[#FFC400]/10 to-[#F6C300]/10 border border-[#FFC400]/30 rounded-xl p-6 mb-6 max-w-md mx-auto">
              <p className="text-sm text-gray-600 mb-1">Nomor Transaksi</p>
              <p className="text-xl font-bold text-[#1B2B1A] mb-4">
                TRX-{new Date().getFullYear()}-{Math.floor(Math.random() * 100000)}
              </p>
              <p className="text-sm text-gray-600 mb-1">Nominal Donasi</p>
              <p className="text-2xl font-bold text-[#1E7A2F]">
                {formatRupiah(selectedAmount)}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-[#1B2B1A] font-semibold rounded-full transition-all flex items-center justify-center space-x-2">
                <Download size={18} />
                <span>Download Bukti</span>
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] text-white font-semibold rounded-full hover:shadow-lg transition-all"
              >
                Selesai
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    if (step === 1) return selectedAmount > 0;
    if (step === 2) return donorName && donorEmail && donorPhone;
    if (step === 3) return paymentMethod;
    return true;
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-[#FFC400] to-[#F6C300] px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1B2B1A]">Donasi Sekarang</h2>
          <button
            onClick={onClose}
            className="text-[#1B2B1A] hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {step < 4 && (
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center justify-between max-w-md mx-auto">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      s === step
                        ? 'bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] scale-110'
                        : s < step
                        ? 'bg-[#FFC400] text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {s < step ? <CheckCircle size={20} /> : s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`w-16 sm:w-24 h-1 mx-2 transition-all ${
                        s < step ? 'bg-[#FFC400]' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
          {renderStep()}
        </div>

        {step < 4 && (
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Kembali
            </button>
            <button
              onClick={() => (step === 3 ? setStep(4) : setStep(step + 1))}
              disabled={!canProceed()}
              className="px-6 py-2.5 bg-gradient-to-r from-[#FFC400] to-[#F6C300] text-[#1B2B1A] font-semibold rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {step === 3 ? 'Bayar Sekarang' : 'Lanjutkan'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
