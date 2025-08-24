import { motion } from 'framer-motion';
import { Truck, Settings, Package, CreditCard, Check } from 'lucide-react'; // Using valid icons
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import { servicesData } from '../utils/constants';
import { containerVariants, itemVariants } from '../utils/helpers';

/**
 * Services page component.
 * @returns {JSX.Element} The Services page.
 */
function Services() {
  const iconMap = {
    Truck: Truck,
    Settings: Settings,
    Package: Package,
    CreditCard: CreditCard,
  };

  const pricingPlans = [
    {
      name: 'Paket Servis Dasar',
      price: 'Rp 500.000',
      features: [
        'Pengecekan 10 Poin',
        'Ganti Oli Mesin',
        'Pembersihan Filter Udara',
        'Pengecekan Rem',
      ],
      buttonText: 'Pesan Sekarang',
    },
    {
      name: 'Paket Servis Lengkap',
      price: 'Rp 1.200.000',
      features: [
        'Semua di Paket Dasar',
        'Pengecekan Menyeluruh',
        'Ganti Filter Oli & Busi',
        'Pembersihan Injektor',
        'Pengecekan Sistem Kelistrikan',
      ],
      buttonText: 'Pesan Sekarang',
      highlight: true,
    },
    {
      name: 'Paket Premium Detailing',
      price: 'Rp 800.000',
      features: [
        'Pembersihan Eksterior Detil',
        'Pembersihan Interior Menyeluruh',
        'Poles Bodi',
        'Perlindungan Cat',
      ],
      buttonText: 'Pesan Sekarang',
    },
  ];

  return (
    <motion.div
      className="py-16 bg-background"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Layanan Kami"
          subtitle="Solusi Otomotif Terlengkap untuk Anda"
        />

        {/* Service Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
        >
          {servicesData.map((service, index) => {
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

        <SectionHeading
          title="Paket Servis & Harga"
          subtitle="Pilih yang Sesuai Kebutuhan Anda"
          className="mt-16"
        />

        {/* Pricing Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              animate={true}
              className={`text-center p-8 ${plan.highlight ? 'border-2 border-secondary shadow-xl' : 'border border-gray-200'}`}
            >
              <h3 className="text-2xl font-bold text-primary mb-4">{plan.name}</h3>
              <p className="text-secondary text-4xl font-bold mb-6">{plan.price}</p>
              <ul className="text-text space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center justify-center">
                    <Check className="w-5 h-5 text-accent mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant={plan.highlight ? 'primary' : 'secondary'} className="w-full">
                {plan.buttonText}
              </Button>
            </Card>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Services;