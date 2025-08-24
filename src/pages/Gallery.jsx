import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { galleryImages } from '../utils/constants';
import { containerVariants, itemVariants, scaleInVariants, cn } from '../utils/helpers';

/**
 * Gallery page component.
 * @returns {JSX.Element} The Gallery page.
 */
function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  const categories = ['Semua', ...new Set(galleryImages.map(img => img.category))];

  const filteredImages = selectedCategory === 'Semua'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (image) => {
    setCurrentImage(image);
    setLightboxOpen(true);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
    }
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage(null);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = ''; // Restore scrolling
    }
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
          title="Galeri Kami"
          subtitle="Jelajahi Koleksi Kendaraan & Layanan"
        />

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          variants={itemVariants}
        >
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'px-5 py-2 rounded-full font-semibold transition-all duration-300',
                selectedCategory === category
                  ? 'bg-secondary text-white shadow-md'
                  : 'bg-white text-primary border border-gray-300 hover:bg-gray-100'
              )}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg bg-white"
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
              onClick={() => openLightbox(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy" // Lazy-load for performance
              />
              <div className="absolute inset-0 bg-primary bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-semibold text-center px-4">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        {lightboxOpen && currentImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-4xl max-h-[90vh] w-full bg-white rounded-lg overflow-hidden shadow-2xl"
              variants={scaleInVariants}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
            >
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white bg-primary rounded-full p-2 hover:bg-secondary transition-colors duration-300 z-10"
                aria-label="Close Lightbox"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div className="p-4 bg-primary text-white text-center">
                <p className="text-lg font-semibold">{currentImage.alt}</p>
                <p className="text-sm text-gray-300">{currentImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default Gallery;