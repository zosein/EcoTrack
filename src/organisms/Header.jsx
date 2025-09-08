import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { toggleTheme, getStoredTheme } from '../utils/theme';
import { useEffect, useState } from 'react';
import Button from '../atoms/Button';

const Header = ({ title, subtitle, actions }) => {
  const [theme, setTheme] = useState('light');
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    setTheme(getStoredTheme());
  }, []);
  const onToggleTheme = () => setTheme(toggleTheme());
  return (
    <motion.div 
      className="sticky top-0 z-30 bg-white/70 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 lg:px-8 h-16 lg:h-20"
      initial={reduceMotion ? false : { y: -12, opacity: 0 }}
      animate={reduceMotion ? {} : { y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
    >
      <div className="h-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h1>
          {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
        </div>
  <div className="flex flex-wrap items-center gap-2">
          {actions && actions.map((action, index) => (
            <Button 
              key={index} 
              variant={action.variant} 
              onClick={action.onClick}
            >
              {action.icon ? <span className="inline-flex items-center">{action.icon}<span className="ml-1">{action.label}</span></span> : action.label}
            </Button>
          ))}
          <Button
            variant="secondary"
            size="icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            className="flex items-center justify-center dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-200 dark:focus:ring-gray-500"
          >
            {theme === 'dark' ? (
              // Sun icon
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-amber-500">
                <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
                <path fillRule="evenodd" d="M12 2.25a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75Zm0 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V18a.75.75 0 0 1 .75-.75Zm9-6a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5H20.25a.75.75 0 0 1 .75.75ZM6 12a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1 0-1.5H5.25A.75.75 0 0 1 6 12Zm11.78-6.53a.75.75 0 0 1 0 1.06l-1.06 1.06a.75.75 0 1 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm-9.44 9.44a.75.75 0 0 1 0 1.06L7.28 18.03a.75.75 0 1 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm12.2 0a.75.75 0 0 1 0 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0ZM6.34 5.47a.75.75 0 0 1 0 1.06L5.28 7.59a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Z" clipRule="evenodd"/>
              </svg>
            ) : (
              // Moon icon
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M21.752 15.002A9.718 9.718 0 0 1 12.75 21c-5.385 0-9.75-4.365-9.75-9.75 0-4.2 2.648-7.777 6.375-9.126a.75.75 0 0 1 .967.967A8.25 8.25 0 0 0 20.25 14.25c0 .256-.013.509-.038.758a.75.75 0 0 1-1.46-.006Z"/>
              </svg>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Header;
