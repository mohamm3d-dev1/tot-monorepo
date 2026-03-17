'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

interface IProps {
  children: React.ReactNode;
  stickyThreshold?: number;
  mainNav: React.ReactNode;
}
export const HeaderTrackHeight = ({ children, stickyThreshold = 94, mainNav }: IProps) => {
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const lastScrollYRef = useRef(0);
  const ticking = useRef(false);

  const updateScrollState = useCallback(() => {
    const currentScrollY = window.scrollY;
    const lastScrollY = lastScrollYRef.current;

    // Determine sticky state
    const shouldBeSticky = currentScrollY > stickyThreshold;

    // Determine scroll direction (only when sticky)
    const shouldHideNav =
      shouldBeSticky && currentScrollY > lastScrollY && currentScrollY > stickyThreshold;

    // Batch state updates to reduce re-renders
    setIsSticky((prev) => (prev !== shouldBeSticky ? shouldBeSticky : prev));
    setIsScrollingDown((prev) => (prev !== shouldHideNav ? shouldHideNav : prev));

    lastScrollYRef.current = currentScrollY;
    ticking.current = false;
  }, [stickyThreshold]);

  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      window.requestAnimationFrame(updateScrollState);
      ticking.current = true;
    }
  }, [updateScrollState]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);
  return (
    <React.Fragment>
      <div
        className={`bg-light transition-all duration-300 ${
          isSticky ? 'fixed top-0 left-0 right-0 z-50 shadow' : 'relative'
        }`}
      >
        <div
          className={`transition-all duration-300 overflow-hidden relative z-10 bg-light ${
            isSticky && isScrollingDown ? 'max-h-0 opacity-0' : 'max-h-[200px] opacity-100'
          }`}
        >
          {mainNav}
        </div>
        {children}
      </div>
      {isSticky && <div className='h-16' />}
    </React.Fragment>
  );
};
