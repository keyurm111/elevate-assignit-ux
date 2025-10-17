import { useEffect, useRef } from 'react';

export const useVanta = (options = {}) => {
  const vantaRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    if (!vantaRef.current) return;

    // Wait for VANTA to be available
    const initVanta = () => {
      if (window.VANTA && window.VANTA.CLOUDS2) {
        effectRef.current = window.VANTA.CLOUDS2({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          backgroundColor: 0x000000,
          skyColor: 0x5ca6ca,
          cloudColor: 0x334d80,
          lightColor: 0xffffff,
          speed: 0.5,
          texturePath: "https://raw.githubusercontent.com/happy358/misc/main/image/clouds2/noise.png",
          scaleMobile: 1,
          ...options
        });

        // Handle resize
        const handleResize = () => {
          if (effectRef.current) {
            effectRef.current.resize();
          }
        };

        window.addEventListener('resize', handleResize);
        
        return () => {
          window.removeEventListener('resize', handleResize);
        };
      } else {
        // Retry after a short delay if VANTA is not yet loaded
        setTimeout(initVanta, 100);
      }
    };

    const cleanup = initVanta();

    return () => {
      if (cleanup) cleanup();
      if (effectRef.current) {
        effectRef.current.destroy();
      }
    };
  }, []);

  return vantaRef;
};
