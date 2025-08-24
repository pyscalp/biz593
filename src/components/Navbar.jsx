import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Car } from 'lucide-react'; // Using Car as a general icon for the logo
import { navLinks } from '../utils/constants';
import { cn } from '../utils/helpers';

/**
 * Navbar component for site navigation.
 * @returns {JSX.Element} The Navbar component.
 */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-primary p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-white text-2xl font-bold flex items-center">
          <Car className="w-8 h-8 mr-2 text-secondary" />
          Tetntang Mobil Medan
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                cn('text-lg', isActive ? 'nav-link-active' : 'nav-link-inactive')
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-white focus:outline-none">
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-white bg-opacity-95 z-40 flex flex-col items-center justify-center space-y-6 animate-fade-in">
          <button onClick={toggleMenu} className="absolute top-4 right-4 text-primary focus:outline-none">
            <X className="w-10 h-10" />
          </button>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={toggleMenu}
              className={({ isActive }) =>
                cn('text-3xl font-semibold', isActive ? 'mobile-nav-link-active' : 'mobile-nav-link-inactive')
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;