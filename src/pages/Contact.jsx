import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { containerVariants, itemVariants } from '../utils/helpers';

/**
 * Contact Us page component.
 * @returns {JSX.Element} The Contact page.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form data submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form after successful submission
  };

  return (
    <motion.div
      className="py-16 bg-background"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Hubungi Kami"
          subtitle="Kami Siap Membantu"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg"
            variants={itemVariants}
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan kepada Kami</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                name="name"
                label="Nama Lengkap"
                placeholder="Masukkan nama lengkap Anda"
                required
                register={register('name', { required: 'Nama lengkap wajib diisi.' })}
                error={errors.name?.message}
              />
              <FormField
                name="email"
                label="Email"
                type="email"
                placeholder="Masukkan alamat email Anda"
                required
                register={register('email', {
                  required: 'Email wajib diisi.',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                    message: 'Alamat email tidak valid.',
                  },
                })}
                error={errors.email?.message}
              />
              <FormField
                name="phone"
                label="Nomor Telepon (Opsional)"
                type="tel"
                placeholder="Masukkan nomor telepon Anda"
                register={register('phone')}
              />
              <FormField
                name="message"
                label="Pesan Anda"
                type="textarea"
                placeholder="Tulis pesan Anda di sini..."
                required
                register={register('message', { required: 'Pesan wajib diisi.' })}
                error={errors.message?.message}
              />
              <Button type="submit" disabled={isSubmitting} className="w-full mt-4">
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg flex flex-col justify-between"
            variants={itemVariants}
          >
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h3>
              <ul className="space-y-4 text-text text-lg">
                <li className="flex items-start">
                  <MapPin className="w-6 h-6 mr-3 text-accent flex-shrink-0" />
                  <span>Jl. Raya Otomotif No. 123, Kecamatan Otomotif, Kota Medan, Sumatera Utara, 20123</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-6 h-6 mr-3 text-accent flex-shrink-0" />
                  <span>(061) 123-4567</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-6 h-6 mr-3 text-accent flex-shrink-0" />
                  <span>info@tetntangmobilmedan.com</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Lokasi Kami</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden shadow-inner">
                {/* Placeholder for Google Maps iframe */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.990400890696!2d98.6783930147535!3d3.59519509740925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x303131d2f2c2c2c1%3A0x123456789abcdef0!2sMedan%2C%20North%20Sumatra%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Tetntang Mobil Medan"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;