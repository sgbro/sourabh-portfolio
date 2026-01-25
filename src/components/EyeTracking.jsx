import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';

const EyeTracking = () => {
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 });
  const eyeRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!eyeRef.current) return;
      
      const { left, top, width, height } = eyeRef.current.getBoundingClientRect();
      const eyeCenterX = left + width / 2;
      const eyeCenterY = top + height / 2;
      
      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      const angle = Math.atan2(dy, dx);
      
      // Limit movement radius
      const radius = 3.5; 
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      
      setPupilPos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const Eye = () => (
    <Box
      ref={eyeRef}
      sx={{
        width: 18,
        height: 18,
        bgcolor: '#ffffff',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1.5px solid #000000',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)'
      }}
    >
      <Box
        sx={{
          width: 10,
          height: 10,
          bgcolor: '#000000',
          borderRadius: '50%',
          transform: `translate(${pupilPos.x}px, ${pupilPos.y}px)`,
          transition: 'transform 0.08s ease-out' 
        }}
      />
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', gap: 0.5, mr: 1, alignItems: 'center' }}>
      <Eye />
      <Eye />
    </Box>
  );
};

export default EyeTracking;
