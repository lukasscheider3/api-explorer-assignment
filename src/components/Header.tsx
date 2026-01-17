import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom'; // <--- WICHTIG: Importieren
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// NavItem Komponente
const NavItem: React.FC<{ to: string; children: React.ReactNode; onClick?: () => void }> = ({ to, children, onClick }) => {
  return (
    <NavLink 
      to={to} 
      onClick={onClick}
      className={({ isActive }) => `relative text-lg font-medium transition-colors duration-300 ${isActive ? 'text-green-400' : 'text-gray-300 hover:text-green-400'}`}
    >
      {({ isActive }) => (
        <>
          {children}
          {isActive && (
            <motion.div
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-green-400"
              layoutId="underline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </>
      )}
    </NavLink>
  );
};

// MobileNavItem Komponente
const MobileNavItem: React.FC<{ to: string; children: React.ReactNode; onClick: () => void }> = ({ to, children, onClick }) => (
  <NavLink 
    to={to} 
    onClick={onClick} 
    className={({ isActive }) => `
      block text-lg font-semibold py-3 px-4 
      transition-all duration-300 rounded-md
      ${isActive ? 'text-green-400 bg-green-400/10' : 'text-gray-300 hover:text-green-400 hover:bg-gray-800/50'}
      mb-2 last:mb-0
    `}
  >
    {children}
  </NavLink>
);

const Header: React.FC = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll-Lock für den Body
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const handleMobileMenuClose = () => setMobileMenuOpen(false);
  const handleMobileMenuOpen = () => setMobileMenuOpen(true);

  return (
    <header className="sticky top-0 z-50 bg-[#111111]/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2 z-50" onClick={handleMobileMenuClose}>
            <span className="text-2xl font-bold text-white">
              api<span className="text-green-400">.</span>explorer
            </span>
          </NavLink>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/random">Random</NavItem>
            <NavItem to="/all">All Entries</NavItem>
          </nav>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden z-50">
            <button 
              onClick={handleMobileMenuOpen} 
              className="text-gray-300 hover:text-green-400 transition-colors p-2"
              aria-label="Open menu"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay - Jetzt mit PORTAL */}
      {createPortal(
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Dunkler Hintergrund-Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm md:hidden"
                onClick={handleMobileMenuClose}
              />
              
              {/* Side Menu Container von rechts */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
                className="fixed top-0 right-0 z-[9999] h-full w-80 max-w-[85vw] bg-[#111111] border-l border-gray-800 shadow-2xl md:hidden flex flex-col"
              >
                {/* Header des Side Menus */}
                <div className="flex items-center justify-between p-6 border-b border-gray-800 bg-[#151515]">
                  <span className="text-xl font-bold text-white">Menu</span>
                  <button 
                    onClick={handleMobileMenuClose}
                    className="text-gray-400 hover:text-green-400 transition-colors p-2"
                    aria-label="Close menu"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                {/* Navigation Links */}
                <nav className="p-6 flex-grow overflow-y-auto">
                  <div className="flex flex-col space-y-2">
                    <MobileNavItem to="/" onClick={handleMobileMenuClose}>Home</MobileNavItem>
                    <MobileNavItem to="/random" onClick={handleMobileMenuClose}>Random</MobileNavItem>
                    <MobileNavItem to="/all" onClick={handleMobileMenuClose}>All Entries</MobileNavItem>
                  </div>
                </nav>
                
                {/* Footer des Side Menus */}
                <div className="p-6 border-t border-gray-800 bg-[#151515]">
                  <div className="flex items-center justify-center">
                    <span className="text-xs text-gray-500 uppercase tracking-widest">
                      © {new Date().getFullYear()} API Explorer
                    </span>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body // Hier wird das Menü direkt an den Body gehängt
      )}
    </header>
  );
};

export default Header;