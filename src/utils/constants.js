/**
 * @typedef {Object} NavLinkItem
 * @property {string} name - The display name of the navigation link.
 * @property {string} path - The path for the navigation link.
 */

/**
 * Navigation links for the website.
 * @type {NavLinkItem[]}
 */
export const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

/**
 * @typedef {Object} ServiceItem
 * @property {string} title - The title of the service.
 * @property {string} description - A brief description of the service.
 * @property {string} icon - The Lucide React icon name for the service.
 */

/**
 * Services offered by the business.
 * @type {ServiceItem[]}
 */
export const servicesData = [
  {
    title: 'Penjualan Mobil Baru & Bekas',
    description: 'Pilihan mobil baru dan bekas berkualitas dengan harga kompetitif. Kami bantu temukan yang terbaik untuk Anda.',
    icon: 'Truck', // Using Truck as a general vehicle icon
  },
  {
    title: 'Perawatan & Servis',
    description: 'Layanan perawatan rutin, perbaikan mesin, dan servis berkala oleh teknisi ahli.',
    icon: 'Settings', // Using Settings for maintenance/service
  },
  {
    title: 'Suku Cadang Asli',
    description: 'Menyediakan suku cadang asli dan berkualitas tinggi untuk berbagai merek mobil.',
    icon: 'Package', // Using Package for parts
  },
  {
    title: 'Pembiayaan & Asuransi',
    description: 'Solusi pembiayaan fleksibel dan pilihan asuransi kendaraan yang komprehensif.',
    icon: 'CreditCard', // Using CreditCard for financing
  },
];

/**
 * @typedef {Object} TestimonialItem
 * @property {string} quote - The testimonial quote.
 * @property {string} author - The name of the person giving the testimonial.
 * @property {string} title - The title or role of the author.
 */

/**
 * Testimonials from satisfied customers.
 * @type {TestimonialItem[]}
 */
export const testimonialsData = [
  {
    quote: 'Pelayanan sangat ramah dan profesional. Saya menemukan mobil impian saya di sini dengan proses yang mudah!',
    author: 'Budi Santoso',
    title: 'Pelanggan Setia',
  },
  {
    quote: 'Bengkelnya bersih, teknisi handal, dan harga transparan. Mobil saya kembali prima setelah diservis di sini.',
    author: 'Siti Aminah',
    title: 'Pemilik Mobil',
  },
  {
    quote: 'Pilihan mobil bekasnya banyak dan semua dalam kondisi bagus. Sangat direkomendasikan untuk yang mencari mobil berkualitas.',
    author: 'Rudi Hartono',
    title: 'Pembeli Mobil',
  },
];

/**
 * @typedef {Object} GalleryImage
 * @property {string} src - The path to the image.
 * @property {string} alt - The alt text for the image.
 * @property {string} category - The category of the image.
 */

/**
 * Gallery images data.
 * @type {GalleryImage[]}
 */
export const galleryImages = [
  { src: '/images/gallery-1.svg', alt: 'Mobil Sedan Sporty', category: 'Sedan' },
  { src: '/images/gallery-2.svg', alt: 'Mobil SUV Keluarga', category: 'SUV' },
  { src: '/images/gallery-3.svg', alt: 'Mobil Hatchback Modern', category: 'Hatchback' },
  { src: '/images/gallery-4.svg', alt: 'Interior Mobil Mewah', category: 'Interior' },
  { src: '/images/gallery-5.svg', alt: 'Proses Servis Mobil', category: 'Servis' },
  { src: '/images/gallery-6.svg', alt: 'Showroom Mobil', category: 'Showroom' },
  { src: '/images/gallery-7.svg', alt: 'Mobil Klasik', category: 'Klasik' },
  { src: '/images/gallery-8.svg', alt: 'Detail Mesin Mobil', category: 'Mesin' },
];