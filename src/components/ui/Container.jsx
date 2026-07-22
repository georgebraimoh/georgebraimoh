import React from 'react';

/**
 * Container Primitive
 * Provides standard max-width constraint (1200px) and centered padding across all screen sizes.
 */
export const Container = ({ children, className = '', id, ...props }) => {
  return (
    <div
      id={id}
      className={`max-w-container mx-auto px-4 sm:px-6 lg:px-8 w-full ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
