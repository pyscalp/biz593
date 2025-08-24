import { motion } from 'framer-motion';
import { cn, itemVariants } from '../utils/helpers';

/**
 * @typedef {Object} CardProps
 * @property {React.ReactNode} children - The content of the card.
 * @property {string} [className=''] - Additional CSS classes for custom styling.
 * @property {boolean} [animate=false] - Whether to apply Framer Motion animation.
 */

/**
 * Reusable Card component.
 * @param {CardProps} props - The props for the Card component.
 * @returns {JSX.Element} The Card component.
 */
function Card({ children, className = '', animate = false }) {
  const baseStyles = 'bg-white rounded-lg shadow-md p-6';

  return animate ? (
    <motion.div
      className={cn(baseStyles, className)}
      variants={itemVariants}
    >
      {children}
    </motion.div>
  ) : (
    <div className={cn(baseStyles, className)}>
      {children}
    </div>
  );
}

export default Card;