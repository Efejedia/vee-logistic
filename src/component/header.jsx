import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Tracking', href: '#tracking' },
    { name: 'Fleet', href: '#fleet' },
  ];

  return (
    // CHANGED 'sticky' to 'fixed' and added 'left-0 w-full' to ensure it stays pinned
    <nav className="fixed top-0 left-0 w-full z-[100] bg-black/80 backdrop-blur-md border-b border-gray-900 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-2 text-2xl font-bold text-white"
        >
          <div className="bg-bottle-green p-2 rounded-lg">
            <Truck size={24} className="text-white" />
          </div>
          <span>Vee<span className="text-bottle-green">Logistic</span></span>
        </motion.div>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-gray-300 hover:text-bottle-green transition-colors font-medium"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-bottle-green text-white px-6 py-2 rounded-full font-semibold hover:bg-forest-dark transition-all"
          >
            Get Started
          </motion.button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-t border-gray-900 mt-4 overflow-hidden w-full absolute left-0"
          >
            <div className="flex flex-col gap-4 p-6 bg-black">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl text-gray-300 hover:text-bottle-green"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-bottle-green text-white w-full py-3 rounded-xl font-bold">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
