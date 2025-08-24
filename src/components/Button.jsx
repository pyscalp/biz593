import { motion } from 'framer-motion';
import { cn, buttonHoverVariants } from '../utils/helpers';

/**
 * @typedef {'primary' | 'secondary' | 'outline'} ButtonVariant
 */

/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} children - The content of the button.
 * @property {ButtonVariant} [variant='primary'] - The visual style of the button.
 * @property {string} [className=''] - Additional CSS classes for custom styling.
 * @property {boolean} [disabled=false] - Whether the button is disabled.
 * @property {() => void} [onClick] - Click event handler.
 * @property {'submit' | 'button' | 'reset'} [type='button'] - The type of the button.
 */

/**
 * Reusable Button component with Framer Motion hover effects.
 * @param {ButtonProps} props - The props for the Button component.
 * @returns {JSX.Element} The Button component.
 */
function Button({ children, variant = 'primary', className = '', disabled = false, onClick, type = 'button' }) {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantStyles = {
    primary: 'bg-secondary text-white hover:bg-amber-600 focus:ring-secondary',
    secondary: 'bg-accent text-white hover:bg-blue-600 focus:ring-accent',
    outline: 'bg-transparent border-2 border-secondary text-secondary hover:bg-secondary hover:text-white focus:ring-secondary',
  };

  return (
    <motion.button
      type={type}
      className={cn(baseStyles, variantStyles[variant], className, disabled && 'opacity-50 cursor-not-allowed')}
      onClick={onClick}
      disabled={disabled}
      variants={buttonHoverVariants}
      whileHover="hover"
      whileTap="tap"
    >
      {children}
    </motion.button>
  );
}

export default Button;