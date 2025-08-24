import { motion } from 'framer-motion';
import { Users, Building, Heart, Globe } from 'lucide-react'; // Using valid icons
import SectionHeading from '../components/SectionHeading';
import { containerVariants, itemVariants } from '../utils/helpers';

/**
 * About Us page component.
 * @returns {JSX.Element} The About page.
 */
function About() {
  return (
    <motion.div
      className="py-16 bg-background"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Tentang Tetntang Mobil Medan"
          subtitle="Kisah Kami"
        />

        <motion.section
          className="mb-16 bg-white p-8 rounded-lg shadow-lg"
          variants={itemVariants}
        >
          <h3 className="text-3xl font-bold text-primary mb-6">Perjalanan Kami</h3>
          <p className="text-lg text-text leading-relaxed mb-4">
            Didirikan pada tahun 2005, Tetntang Mobil Medan bermula dari sebuah bengkel kecil dengan visi besar: menjadi pusat solusi otomotif terkemuka di Medan. Dengan dedikasi dan komitmen terhadap kualitas, kami tumbuh menjadi penyedia layanan lengkap yang dipercaya oleh ribuan pelanggan.
          </p>
          <p className="text-lg text-text leading-relaxed">
            Kami percaya bahwa setiap kendaraan memiliki cerita, dan kami hadir untuk memastikan cerita itu berlanjut dengan baik. Dari penjualan mobil baru dan bekas, hingga perawatan berkala dan penyediaan suku cadang asli, kami selalu mengutamakan kepuasan dan keamanan Anda.
          </p>
        </motion.section>

        <SectionHeading
          title="Nilai-Nilai Kami"
          subtitle="Pilar Kekuatan"
          className="mt-16"
        />

        <motion.section
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          variants={containerVariants}
        >
          <motion.div className="bg-white p-6 rounded-lg shadow-md text-center" variants={itemVariants}>
            <Users className="w-16 h-16 text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-2">Pelanggan Prioritas</h4>
            <p className="text-text">Kepuasan Anda adalah motivasi utama kami. Kami mendengarkan dan memberikan solusi terbaik.</p>
          </motion.div>
          <motion.div className="bg-white p-6 rounded-lg shadow-md text-center" variants={itemVariants}>
            <Building className="w-16 h-16 text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-2">Integritas & Transparansi</h4>
            <p className="text-text">Kami beroperasi dengan kejujuran penuh, memberikan informasi yang jelas dan harga yang adil.</p>
          </motion.div>
          <motion.div className="bg-white p-6 rounded-lg shadow-md text-center" variants={itemVariants}>
            <Heart className="w-16 h-16 text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-2">Kualitas Tanpa Kompromi</h4>
            <p className="text-text">Setiap layanan dan produk kami menjamin standar kualitas tertinggi.</p>
          </motion.div>
          <motion.div className="bg-white p-6 rounded-lg shadow-md text-center" variants={itemVariants}>
            <Globe className="w-16 h-16 text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-2">Inovasi Berkelanjutan</h4>
            <p className="text-text">Kami terus beradaptasi dengan teknologi terbaru untuk layanan yang lebih baik.</p>
          </motion.div>
        </motion.section>

        <SectionHeading
          title="Tim Kami"
          subtitle="Wajah di Balik Layanan"
          className="mt-16"
        />

        <motion.section
          className="bg-white p-8 rounded-lg shadow-lg text-center"
          variants={itemVariants}
        >
          <p className="text-lg text-text leading-relaxed mb-4">
            Di Tetntang Mobil Medan, kami bangga memiliki tim profesional yang berdedikasi dan berpengalaman. Dari konsultan penjualan yang ramah hingga teknisi bersertifikat, setiap anggota tim kami berkomitmen untuk memberikan pengalaman terbaik bagi Anda.
          </p>
          <p className="text-lg text-text leading-relaxed">
            Kami adalah keluarga yang bersemangat tentang otomotif, siap membantu Anda dengan segala kebutuhan kendaraan Anda.
          </p>
          {/* Placeholder for team images/profiles if desired */}
          <div className="flex justify-center mt-8 space-x-4">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm">Foto Tim</div>
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm">Foto Tim</div>
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm">Foto Tim</div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}

export default About;