import React from 'react';
import { useVanta } from '@/hooks/use-vanta';

interface VantaBackgroundProps {
  className?: string;
  options?: any;
}

const VantaBackground: React.FC<VantaBackgroundProps> = ({ 
  className = '', 
  options = {} 
}) => {
  const vantaRef = useVanta(options);

  return (
    <div
      ref={vantaRef}
      className={`absolute inset-0 w-full h-full -z-10 rounded-3xl ${className}`}
      style={{
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none'
      }}
    />
  );
};

export default VantaBackground;
