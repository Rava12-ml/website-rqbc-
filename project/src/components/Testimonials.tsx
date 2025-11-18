import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Bu Siti Aminah',
    role: 'Wali Santri',
    content: 'Alhamdulillah, anak saya sangat berkembang di Binar Cahaya. Hafalan Al-Qur\'an meningkat pesat dan akhlaknya pun semakin baik.',
    rating: 5,
  },
  {
    name: 'Pak Ahmad Fauzi',
    role: 'Donatur Tetap',
    content: 'Senang bisa berkontribusi untuk pendidikan anak-anak dhuafa. Laporan donasi sangat transparan dan terpercaya.',
    rating: 5,
  },
  {
    name: 'Bu Fatimah',
    role: 'Wali Santri',
    content: 'Ustadz dan ustadzahnya sangat perhatian. Program tahfidz dan pendidikan formalnya seimbang dan berkualitas.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#FAFBF9] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1B2B1A] mb-4">
            Testimoni Keluarga Besar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kepercayaan dan kepuasan adalah prioritas kami
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100 relative"
            >
              <div className="absolute -top-4 left-8 w-12 h-12 bg-gradient-to-br from-[#FFC400] to-[#F6C300] rounded-full flex items-center justify-center shadow-lg">
                <Quote className="text-white" size={24} />
              </div>

              <div className="flex mb-4 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-[#FFC400] fill-current"
                    size={18}
                  />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="pt-6 border-t border-gray-100">
                <h4 className="font-bold text-[#1B2B1A]">{testimonial.name}</h4>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
