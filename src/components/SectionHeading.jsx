import React from 'react';
import { motion } from 'framer-motion';
import { cn, itemVariants } from '../utils/helpers';

/**
 * @typedef {Object} SectionHeadingProps
 * @property {string} title - The main title of the section.
 * @property {string} [subtitle] - An optional subtitle for the section.
 * @property {string} [className=''] - Additional CSS classes for custom styling.
 */

/**
 * Reusable component for section headings.
 * @param {SectionHeadingProps} props - The props for the SectionHeading component.
 * @returns {JSX.Element} The SectionHeading component.
 */
function SectionHeading({ title, subtitle, className = '' }) {
  return (
    <motion.div
      className={cn('text-center mb-12', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={itemVariants}
    >
      {subtitle && (
        <p className="text-accent text-lg font-semibold mb-2">{subtitle}</p>
      )}
      <h2 className="text-4xl font-bold text-primary leading-tight">
        {title}
      </h2>
    </motion.div>
  );
}

export default SectionHeading;