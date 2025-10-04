import { motion } from "framer-motion";
import { useMemo } from "react";

interface SpinningWheelProps {
  values: number[];
  rotation: number;
  duration?: number;
}

export default function SpinningWheel({ values, rotation, duration = 2.8 }: SpinningWheelProps) {
  const sliceCount = values.length;
  const sliceAngle = 360 / sliceCount;
  const size = 360;
  const radius = size / 2;

  const palette = useMemo(() => [
    "hsl(210, 50%, 92%)",
    "hsl(0, 43%, 94%)",
    "hsl(140, 45%, 93%)",
    "hsl(280, 40%, 94%)",
    "hsl(45, 100%, 93%)",
    "hsl(170, 48%, 93%)",
    "hsl(330, 60%, 95%)",
    "hsl(230, 60%, 96%)",
  ], []);

  const slices = useMemo(() => {
    return Array.from({ length: sliceCount }, (_, i) => {
      const start = i * sliceAngle - 90;
      const end = start + sliceAngle;
      const largeArc = sliceAngle > 180 ? 1 : 0;

      const startRad = (start * Math.PI) / 180;
      const endRad = (end * Math.PI) / 180;

      const x1 = radius + radius * Math.cos(startRad);
      const y1 = radius + radius * Math.sin(startRad);
      const x2 = radius + radius * Math.cos(endRad);
      const y2 = radius + radius * Math.sin(endRad);

      const d = `M ${radius} ${radius} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

      const mid = start + sliceAngle / 2;
      const midRad = (mid * Math.PI) / 180;
      const textR = radius * 0.63;
      const tx = radius + textR * Math.cos(midRad);
      const ty = radius + textR * Math.sin(midRad);

      return { i, d, tx, ty };
    });
  }, [sliceCount, sliceAngle, radius]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <motion.svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="drop-shadow-xl rounded-full bg-white/60 backdrop-blur"
        animate={{ rotate: rotation }}
        transition={{ type: "tween", ease: [0.2, 0.8, 0.2, 1], duration }}
      >
        {slices.map(({ i, d, tx, ty }) => (
          <g key={i}>
            <path d={d} fill={palette[i % palette.length]} stroke="#ffffff" strokeWidth={2} />
            <text
              x={tx}
              y={ty}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Inter', system-ui" }}
              fill="hsl(222, 47%, 11%)"
            >
              {values[i]}
            </text>
          </g>
        ))}

        <circle cx={radius} cy={radius} r={radius * 0.22} fill="#ffffff" stroke="hsl(214, 32%, 91%)" strokeWidth={2} />
        <text
          x={radius}
          y={radius}
          textAnchor="middle"
          dominantBaseline="central"
          style={{ fontSize: 36, fontWeight: 800, letterSpacing: 1, fontFamily: "'Inter', system-ui" }}
          fill="hsl(222, 47%, 11%)"
        >
          +
        </text>
      </motion.svg>
    </div>
  );
}
