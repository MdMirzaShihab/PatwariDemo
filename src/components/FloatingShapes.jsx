import { motion } from 'framer-motion';

// Full shapes for desktop
const shapes = [
  { type: 'circle', x: '8%', y: '18%', size: 220, duration: 30, delay: 0, color: 'primary' },
  { type: 'hexagon', x: '75%', y: '12%', size: 100, duration: 26, delay: 2, color: 'primary' },
  { type: 'circle', x: '85%', y: '65%', size: 260, duration: 35, delay: 1, color: 'primary' },
  { type: 'diamond', x: '18%', y: '70%', size: 90, duration: 28, delay: 3, color: 'gold' },
  { type: 'hexagon', x: '50%', y: '5%', size: 70, duration: 22, delay: 0.5, color: 'gold' },
  { type: 'circle', x: '60%', y: '80%', size: 180, duration: 32, delay: 2.5, color: 'primary' },
];

// Reduced shapes for mobile - only 2 for subtle depth without lag
const mobileShapes = [
  { type: 'circle', x: '10%', y: '20%', size: 150, color: 'primary' },
  { type: 'circle', x: '80%', y: '70%', size: 180, color: 'primary' },
];

function CircleShape({ size, color }) {
  const c = color === 'gold' ? '245,158,11' : '0,106,78';
  return (
    <div
      className="rounded-full"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, rgba(${c},0.06) 0%, rgba(${c},0) 70%)`,
      }}
    />
  );
}

function HexagonShape({ size, color }) {
  const fill = color === 'gold' ? 'rgba(245,158,11,0.04)' : 'rgba(0,106,78,0.05)';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon
        points="50,2 95,25 95,75 50,98 5,75 5,25"
        fill={fill}
        stroke="none"
      />
    </svg>
  );
}

function DiamondShape({ size, color }) {
  const fill = color === 'gold' ? 'rgba(245,158,11,0.035)' : 'rgba(0,106,78,0.04)';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon
        points="50,5 95,50 50,95 5,50"
        fill={fill}
        stroke="none"
      />
    </svg>
  );
}

const shapeComponents = { circle: CircleShape, hexagon: HexagonShape, diamond: DiamondShape };

export default function FloatingShapes({ isMobile = false, prefersReducedMotion = false }) {
  // On mobile or reduced motion: render fewer, static shapes for performance
  if (isMobile || prefersReducedMotion) {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Simplified ambient glow - single element, smaller blur */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/5 blur-[80px]" />

        {/* Static shapes - no animations */}
        {mobileShapes.map((shape, i) => {
          const ShapeComp = shapeComponents[shape.type];
          return (
            <div
              key={i}
              className="absolute"
              style={{ left: shape.x, top: shape.y }}
            >
              <ShapeComp size={shape.size} color={shape.color} />
            </div>
          );
        })}
      </div>
    );
  }

  // Desktop: full animated experience
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Warm ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-gold-accent/[0.03] blur-[100px]" />

      {/* Slow-drifting geometric shapes */}
      {shapes.map((shape, i) => {
        const ShapeComp = shapeComponents[shape.type];
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: shape.x, top: shape.y, willChange: 'transform' }}
            animate={{
              y: [0, -18, 0, 12, 0],
              x: [0, 8, -5, 3, 0],
              rotate: [0, 12, -8, 4, 0],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: shape.delay,
            }}
          >
            <ShapeComp size={shape.size} color={shape.color} />
          </motion.div>
        );
      })}
    </div>
  );
}
