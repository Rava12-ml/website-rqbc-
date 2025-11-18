import { useState } from 'react';
import { X, User, Users as UsersIcon, Upload, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface AdmissionModalProps {
  onClose: () => void;
}

export default function AdmissionModal({ onClose }: AdmissionModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    studentName: '',
    studentAge: '',
    studentGender: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    parentAddress: '',
    documents: [] as string[],
  });

  const handleSubmit = () => {
    setStep(4);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#1B2B1A] mb-6 flex items-center space-x-2">
              <User className="text-[#1E7A2F]" />
              <span>Data Calon Santri</span>
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Usia
                </label>
                <input
                  type="number"
                  value={formData.studentAge}
                  onChange={(e) => setFormData({ ...formData, studentAge: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                  placeholder="Tahun"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jenis Kelamin
                </label>
                <select
                  value={formData.studentGender}
                  onChange={(e) => setFormData({ ...formData, studentGender: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                >
                  <option value="">Pilih</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#1B2B1A] mb-6 flex items-center space-x-2">
              <UsersIcon className="text-[#1E7A2F]" />
              <span>Data Orang Tua/Wali</span>
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Orang Tua/Wali
              </label>
              <input
                type="text"
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Telepon
                </label>
                <input
                  type="tel"
                  value={formData.parentPhone}
                  onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                  placeholder="08xx xxxx xxxx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all"
                  placeholder="email@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alamat Lengkap
              </label>
              <textarea
                value={formData.parentAddress}
                onChange={(e) => setFormData({ ...formData, parentAddress: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E7A2F] focus:border-transparent outline-none transition-all resize-none"
                placeholder="Masukkan alamat lengkap"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#1B2B1A] mb-6 flex items-center space-x-2">
              <Upload className="text-[#1E7A2F]" />
              <span>Upload Dokumen</span>
            </h3>

            <div className="space-y-4">
              {['Foto Calon Santri', 'Kartu Keluarga', 'Akta Kelahiran'].map((doc, index) => (
                <div key={index} className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-[#1E7A2F] transition-colors">
                  <div className="text-center">
                    <Upload className="mx-auto text-gray-400 mb-3" size={32} />
                    <p className="text-sm font-medium text-gray-700 mb-1">{doc}</p>
                    <p className="text-xs text-gray-500 mb-3">PDF, JPG, atau PNG (Max 2MB)</p>
                    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors">
                      Pilih File
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#FFC400]/10 border border-[#FFC400]/30 rounded-xl p-4 mt-6">
              <p className="text-sm text-gray-700">
                <strong>Catatan:</strong> Pastikan semua dokumen terlihat jelas dan dapat dibaca dengan baik.
              </p>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#1E7A2F] to-[#2a9d43] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-white" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-[#1B2B1A] mb-4">
              Pendaftaran Berhasil!
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Terima kasih telah mendaftarkan calon santri. Kami akan menghubungi Anda melalui email dan WhatsApp untuk proses selanjutnya.
            </p>
            <div className="bg-[#FAFBF9] rounded-xl p-6 mb-6 max-w-md mx-auto">
              <p className="text-sm text-gray-600 mb-2">Nomor Pendaftaran</p>
              <p className="text-2xl font-bold text-[#1E7A2F]">BC-2025-{Math.floor(Math.random() * 10000)}</p>
            </div>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] text-white font-semibold rounded-full hover:shadow-lg transition-all"
            >
              Selesai
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Pendaftaran Santri Baru</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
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
                        ? 'bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] text-white scale-110'
                        : s < step
                        ? 'bg-[#1E7A2F] text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {s < step ? <CheckCircle size={20} /> : s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`w-16 sm:w-24 h-1 mx-2 transition-all ${
                        s < step ? 'bg-[#1E7A2F]' : 'bg-gray-200'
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
              className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2"
            >
              <ArrowLeft size={18} />
              <span>Kembali</span>
            </button>
            <button
              onClick={() => (step === 3 ? handleSubmit() : setStep(step + 1))}
              className="px-6 py-2.5 bg-gradient-to-r from-[#1E7A2F] to-[#2a9d43] text-white font-semibold rounded-full hover:shadow-lg transition-all flex items-center space-x-2"
            >
              <span>{step === 3 ? 'Kirim' : 'Lanjutkan'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
