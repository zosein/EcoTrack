import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, List, Menu } from 'react-feather';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/ecotrack.svg';

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const navLinkClasses = ({ isActive }) =>
    `flex items-center px-4 py-3 text-gray-700 hover:bg-emerald-100 hover:text-emerald-800 rounded-lg transition-colors duration-200 ${
      isActive ? 'bg-emerald-100 text-emerald-800 font-semibold' : 'font-medium'
    }`;

  return (
    <>
    {/* Top bar for mobile */}
  <div className="lg:hidden sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 h-16 safe-top flex items-center justify-between">
        <img src={logo} alt="EcoTrack" className="h-10 w-auto" />
  <button aria-label="Abrir menu" onClick={() => setOpen((v) => !v)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <Menu size={20} />
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex-col">
        <div className="h-20 flex items-center justify-center border-b border-gray-200 dark:border-gray-800">
          <img src={logo} alt="EcoTrack" className="h-16 w-auto" />
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavLink to="/" className={navLinkClasses}>
            <Home size={20} className="mr-3" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/consumos" className={navLinkClasses}>
            <List size={20} className="mr-3" />
            <span>Meus Consumos</span>
          </NavLink>
        </nav>
        <div className="px-4 py-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">© 2025 EcoTrack</p>
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: -260, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -260, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col lg:hidden safe-top safe-bottom"
          >
            <div className="h-16 px-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <img src={logo} alt="EcoTrack" className="h-10 w-auto" />
              <button aria-label="Fechar menu" onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                ✕
              </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2" onClick={() => setOpen(false)}>
              <NavLink to="/" className={navLinkClasses}>
                <Home size={20} className="mr-3" />
                <span>Dashboard</span>
              </NavLink>
              <NavLink to="/consumos" className={navLinkClasses}>
                <List size={20} className="mr-3" />
                <span>Meus Consumos</span>
              </NavLink>
            </nav>
            <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">© 2025 EcoTrack</p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
