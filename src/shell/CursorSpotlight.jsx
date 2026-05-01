import { useEffect, useState } from 'react';

export default function CursorSpotlight() {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let animationFrameId;

    const handleMouseMove = (e) => {
      animationFrameId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    const handleMouseOver = (e) => {
      // Si el mouse pasa sobre un botón, input o enlace, intensificamos el brillo
      if (
        e.target.tagName.toLowerCase() === 'button' ||
        e.target.tagName.toLowerCase() === 'a' ||
        e.target.tagName.toLowerCase() === 'input' ||
        e.target.closest('button') ||
        e.target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed top-0 left-0 rounded-full blur-[80px] mix-blend-screen z-0 transition-all duration-[150ms] ease-out will-change-transform
        ${isHovering ? 'w-[150px] h-[150px] bg-accent-pink/30' : 'w-[250px] h-[250px] bg-accent-blue/15'}
      `}
      style={{
        transform: `translate(${position.x - (isHovering ? 75 : 125)}px, ${position.y - (isHovering ? 75 : 125)}px)`,
      }}
    />
  );
}
