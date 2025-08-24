import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Camera, MessageCircle } from 'lucide-react';
import { navLinks } from '../utils/constants';

/**
 * Footer component for the website.
 * @returns {JSX.Element} The Footer component.
 */
function Footer() {
  return (
    <footer className="bg-primary text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary">Tetntang Mobil Medan</h3>
          <p className="text-sm text-gray-300">
            Pusat solusi otomotif terpercaya di Medan. Kami menyediakan pilihan mobil berkualitas, layanan perawatan profesional, dan suku cadang asli untuk kebutuhan Anda.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary">Tautan Cepat</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-gray-300 hover:text-secondary transition-colors duration-300 text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary">Kontak Kami</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-accent" />
              <span>Jl. Raya Otomotif No. 123, Medan, Sumatera Utara</span>
            </li>
            <li className="flex items-center">
              <Phone className="w-5 h-5 mr-2 text-accent" />
              <span>(061) 123-4567</span>
            </li>
            <li className="flex items-center">
              <Mail className="w-5 h-5 mr-2 text-accent" />
              <span>info@tetntangmobilmedan.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-secondary">Ikuti Kami</h3>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-secondary transition-colors duration-300">
              <Globe className="w-6 h-6" /> {/* Using Globe as a placeholder for social media */}
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-secondary transition-colors duration-300">
              <Camera className="w-6 h-6" /> {/* Using Camera as a placeholder for Instagram */}
            </a>
            <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-secondary transition-colors duration-300">
              <MessageCircle className="w-6 h-6" /> {/* Using MessageCircle as a placeholder for Twitter */}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Tetntang Mobil Medan. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;