import { useEffect, useState } from 'react';

export default function CursorGradient() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div 
      className="cursor-gradient fixed inset-0 z-0 pointer-events-none" 
      style={{
        background: `radial-gradient(circle at ${position.x}px ${position.y}px, rgba(0, 102, 255, 0.08) 0%, transparent 60%)`
      }}
    />
  );
}
