import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [hoverState, setHoverState] = useState('default'); // 'default', 'link', 'nda', 'live', 'project', 'hide'
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Motion values for positions
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Elastic spring config for smooth trailing outer ring
  const ringSpringConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const ringX = useSpring(mouseX, ringSpringConfig);
  const ringY = useSpring(mouseY, ringSpringConfig);

  // Snappy spring config for inner dot
  const dotSpringConfig = { stiffness: 600, damping: 35 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  useEffect(() => {
    // Detect mobile/touch devices
    const checkTouchDevice = () => {
      setIsTouchDevice(
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0 || 
        window.matchMedia('(pointer: coarse)').matches
      );
    };
    checkTouchDevice();

    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    
    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);

    // Dynamic global hover target detection
    const handleMouseOver = (e) => {
      let target = e.target;
      
      // Traverse up parent tree to check for interactive classes, tags or attributes
      while (target && target !== document) {
        // 1. NDA / Confidential Cards
        if (target.getAttribute && target.getAttribute('data-cursor') === 'nda') {
          setHoverState('nda');
          return;
        }
        
        // 2. Live links/buttons
        if (target.getAttribute && target.getAttribute('data-cursor') === 'live') {
          setHoverState('live');
          return;
        }

        // 3. General project items
        if (target.getAttribute && target.getAttribute('data-cursor') === 'project') {
          setHoverState('project');
          return;
        }

        // 4. Input forms / Text areas
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
          setHoverState('hide');
          return;
        }

        // 5. General links, buttons, clickables
        if (
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.classList?.contains('cursor-pointer') ||
          target.getAttribute?.('role') === 'button'
        ) {
          // If it's a specific nav link or chevron
          if (target.getAttribute?.('href')?.startsWith('#')) {
            setHoverState('go');
          } else {
            setHoverState('link');
          }
          return;
        }
        
        target = target.parentNode;
      }
      
      setHoverState('default');
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible, isTouchDevice, mouseX, mouseY]);

  // Touch device fallback: Render nothing
  if (isTouchDevice || !isVisible) return null;

  // Configuration settings for different hover states
  const getStylesByState = () => {
    switch (hoverState) {
      case 'link':
        return {
          ring: {
            width: 70,
            height: 70,
            backgroundColor: 'rgba(6, 182, 212, 0.15)',
            borderColor: 'rgba(6, 182, 212, 0.6)',
            borderWidth: '1.5px',
          },
          dot: { scale: 0, opacity: 0 },
          text: 'CLICK',
          textColor: 'text-cyan-400'
        };
      case 'go':
        return {
          ring: {
            width: 64,
            height: 64,
            backgroundColor: 'rgba(139, 92, 246, 0.15)',
            borderColor: 'rgba(139, 92, 246, 0.6)',
            borderWidth: '1.5px',
          },
          dot: { scale: 0, opacity: 0 },
          text: 'GO 🠟',
          textColor: 'text-violet-400'
        };
      case 'project':
        return {
          ring: {
            width: 76,
            height: 76,
            backgroundColor: 'rgba(236, 72, 153, 0.12)',
            borderColor: 'rgba(236, 72, 153, 0.6)',
            borderWidth: '1.5px',
          },
          dot: { scale: 0, opacity: 0 },
          text: 'VIEW',
          textColor: 'text-pink-400'
        };
      case 'nda':
        return {
          ring: {
            width: 80,
            height: 80,
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            borderColor: 'rgba(239, 68, 68, 0.8)',
            borderWidth: '2px',
          },
          dot: { scale: 0, opacity: 0 },
          text: 'NDA 🔒',
          textColor: 'text-red-400 font-mono tracking-widest'
        };
      case 'live':
        return {
          ring: {
            width: 80,
            height: 80,
            backgroundColor: 'rgba(6, 182, 212, 0.2)',
            borderColor: 'rgba(6, 182, 212, 0.8)',
            borderWidth: '2px',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)'
          },
          dot: { scale: 0, opacity: 0 },
          text: 'LIVE ↗',
          textColor: 'text-cyan-300 font-bold'
        };
      case 'hide':
        return {
          ring: { scale: 0, opacity: 0 },
          dot: { scale: 0, opacity: 0 },
          text: '',
          textColor: ''
        };
      case 'default':
      default:
        return {
          ring: {
            width: 36,
            height: 36,
            backgroundColor: 'rgba(255, 255, 255, 0)',
            borderColor: 'rgba(6, 182, 212, 0.4)', // cyan border
            borderWidth: '1.5px',
          },
          dot: { scale: 1, opacity: 1 },
          text: '',
          textColor: ''
        };
    }
  };

  const cursorStyles = getStylesByState();

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999] overflow-hidden">
      {/* Outer Spring Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          ...cursorStyles.ring,
        }}
        animate={{
          scale: isClicked ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className="rounded-full absolute flex items-center justify-center pointer-events-none transition-all duration-200 ease-out border"
      >
        {/* Animated label inside outer ring */}
        {cursorStyles.text && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`text-[9px] font-black tracking-widest ${cursorStyles.textColor} select-none whitespace-nowrap`}
          >
            {cursorStyles.text}
          </motion.span>
        )}
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorStyles.dot.scale,
          opacity: cursorStyles.dot.opacity,
          backgroundColor: hoverState === 'default' ? '#06b6d4' : '#ffffff',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
        className="w-2.5 h-2.5 rounded-full absolute pointer-events-none z-10 shadow-[0_0_8px_rgba(6,182,212,0.8)]"
      />
    </div>
  );
};

export default CustomCursor;
