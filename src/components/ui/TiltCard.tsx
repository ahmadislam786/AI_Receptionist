import React, { useRef, useState } from "react";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function TiltCard({ children, className = "", ...rest }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState<string>(
    "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [sheen, setSheen] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Very subtle lift, no wild 3D rotation
    setTransform("translateY(-4px)");
    setSheen({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  }

  function handleMouseLeave() {
    setTransform("translateY(0px)");
    setHovered(false);
  }

  function handleMouseEnter() {
    setHovered(true);
  }

  return (
    <div
      ref={ref}
      style={{ transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`transition-all duration-300 ease-out will-change-transform relative ${className}`}
      {...rest}
    >
      {/* Subtle Sheen overlay */}
      {hovered && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(255,255,255,0.03) 0%, transparent 60%)`,
          }}
        />
      )}
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
}
