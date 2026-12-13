import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';

// Maximum distance (px) the pupil can move from the centre of the eye.
const PUPIL_RADIUS = 3.5;

const Eye = () => {
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 });
  const eyeRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!eyeRef.current) return;

      const { left, top, width, height } = eyeRef.current.getBoundingClientRect();
      const angle = Math.atan2(
        e.clientY - (top + height / 2),
        e.clientX - (left + width / 2)
      );

      setPupilPos({
        x: Math.cos(angle) * PUPIL_RADIUS,
        y: Math.sin(angle) * PUPIL_RADIUS,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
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
};

const EyeTracking = () => (
  <Box sx={{ display: 'flex', gap: 0.5, mr: 1, alignItems: 'center' }}>
    <Eye />
    <Eye />
  </Box>
);

export default EyeTracking;
