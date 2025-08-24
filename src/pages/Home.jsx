import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Truck, Settings, Package } from 'lucide-react'; // Using valid icons
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';
import { servicesData, testimonialsData } from '../utils/constants';
import { containerVariants, itemVariants, scaleInVariants } from '../utils/helpers';

/**
 * Home page component.
 * @returns {JSX.Element} The Home page.
 */
function Home() {
  const iconMap = {
    Truck: Truck,
    Settings: Settings,
    Package: Package,
    // Add other icons if needed for services
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white hero-gradient">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(/images/hero-bg-pattern.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        <motion.div
          className="relative z-10 px-4"
          initial="hidden"
          animate="show"
          variants={containerVariants}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            variants={itemVariants}
          >
            Temukan Mobil Impian Anda <br className="hidden md:block" /> di <span className="text-secondary">Medan</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto mb-10 opacity-90"
            variants={itemVariants}
          >
            Pusat solusi otomotif terpercaya di Medan. Kami menyediakan pilihan mobil berkualitas, layanan perawatan profesional, dan suku cadang asli untuk kebutuhan Anda.
          </motion.p>
          <motion.div variants={scaleInVariants}>
            <Button variant="primary" className="text-lg px-8 py-4">
              <Link to="/services">Jelajahi Layanan Kami</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Layanan Unggulan Kami"
            subtitle="Solusi Otomotif Lengkap"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {servicesData.slice(0, 3).map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card key={index} animate={true} className="text-center">
                  {IconComponent && <IconComponent className="w-16 h-16 text-accent mx-auto mb-4" />}
                  <h3 className="text-2xl font-semibold text-primary mb-3">{service.title}</h3>
                  <p className="text-text">{service.description}</p>
                </Card>
              );
            })}
          </motion.div>
          <motion.div
            className="text-center mt-12"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <Button variant="outline">
              <Link to="/services">Lihat Semua Layanan</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Apa Kata Pelanggan Kami?"
            subtitle="Testimoni Jujur"
            className="text-white"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {testimonialsData.map((testimonial, index) => (
              <Card key={index} animate={true} className="bg-white text-text p-6">
                <p className="italic mb-4 text-lg">"{testimonial.quote}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
                <p className="text-sm text-gray-600">{testimonial.title}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="bg-accent p-10 rounded-lg shadow-xl text-white"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={scaleInVariants}
          >
            <h2 className="text-4xl font-bold mb-4">Siap Memulai Perjalanan Otomotif Anda?</h2>
            <p className="text-xl mb-8 opacity-90">
              Hubungi kami hari ini untuk konsultasi gratis atau kunjungi showroom kami.
            </p>
            <Button variant="primary" className="text-lg px-8 py-4 bg-secondary hover:bg-amber-600">
              <Link to="/contact">Hubungi Kami Sekarang</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;