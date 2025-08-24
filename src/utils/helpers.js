import clsx from 'clsx';

/**
 * A utility function to conditionally join class names together.
 * This is a simplified version of `clsx` for demonstration and to adhere to available dependencies.
 * @param {...(string | boolean | null | undefined | Record<string, boolean>)} inputs - Class names or objects mapping class names to booleans.
 * @returns {string} The combined class names string.
 */
export function cn(...inputs) {
  return clsx(inputs);
}

/**
 * Framer Motion variants for staggered animations.
 */
export const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

/**
 * Framer Motion variants for elements fading in from bottom.
 */
export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

/**
 * Framer Motion variants for elements scaling in.
 */
export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

/**
 * Framer Motion variants for button hover effects.
 */
export const buttonHoverVariants = {
  hover: {
    scale: 1.05,
    boxShadow: '0px 8px 15px rgba(0, 0, 0, 0.2)',
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  tap: {
    scale: 0.95,
  },
};