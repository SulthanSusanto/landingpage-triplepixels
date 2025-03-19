'use client';

import React from 'react';

export default function ScrollButton({ targetId, children }) {
  const handleScroll = (e) => {
    e.preventDefault();
    
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      // Get window width to detect mobile screens
      const isMobile = window.innerWidth < 768;
      
      // Calculate the scroll position
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      
      // On mobile, offset the scroll position to ensure the component is properly visible
      // but not right at the top of the screen
      const offset = isMobile ? -60 : 0;
      const scrollToPosition = targetPosition + offset;
      
      // Scroll to the calculated position with smooth behavior
      window.scrollTo({
        top: scrollToPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <a 
      href={`#${targetId}`} 
      onClick={handleScroll} 
      className="link-hover-anim underline align-middle"
      data-link-animate="y"
    >
      {children}
    </a>
  );
}
