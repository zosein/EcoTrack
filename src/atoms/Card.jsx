import React from 'react';

const Card = ({ children, title, header, footer, className = '' }) => {
  return (
  <div className={`bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-shadow ${className}`}>
      {(title || header) && (
        <div className="px-4 sm:px-6 py-4 sm:py-5">
          {title ? (
            <h3 className="text-lg font-semibold text-gray-900 break-words">{title}</h3>
          ) : (
            header
          )}
        </div>
      )}
      <div className={`p-4 sm:p-6 ${title || header ? 'pt-0' : ''}`}>
        {children}
      </div>
      {footer && (
        <div className="px-4 sm:px-6 py-4 border-t border-gray-100 dark:border-gray-800">{footer}</div>
      )}
    </div>
  );
};

export default Card;
