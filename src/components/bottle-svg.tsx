"use client";

import { motion } from "framer-motion";

interface BottleSVGProps {
  variant: "standard" | "slim" | "glass";
  className?: string;
  isHovered?: boolean;
}

export function BottleSVG({ variant, className = "", isHovered = false }: BottleSVGProps) {
  const configs = {
    standard: {
      bodyColor: "#e8f4f8",
      capColor: "#1a2332",
      labelColor: "#c8e6f0",
      width: 80,
      height: 260,
      bodyWidth: 60,
      neckWidth: 24,
    },
    slim: {
      bodyColor: "#dbeef5",
      capColor: "#b8966c",
      labelColor: "#8bbdd4",
      width: 60,
      height: 280,
      bodyWidth: 44,
      neckWidth: 20,
    },
    glass: {
      bodyColor: "rgba(200, 230, 240, 0.4)",
      capColor: "#1a2332",
      labelColor: "#b8966c",
      width: 70,
      height: 270,
      bodyWidth: 54,
      neckWidth: 22,
    },
  };

  const c = configs[variant];
  const cx = c.width / 2;

  return (
    <motion.svg
      width={c.width}
      height={c.height}
      viewBox={`0 0 ${c.width} ${c.height}`}
      className={className}
      animate={{ rotateY: isHovered ? 15 : 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ filter: "drop-shadow(0 20px 40px rgba(26,35,50,0.15))" }}
    >
      <defs>
        <linearGradient id={`bottle-grad-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.1)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
        </linearGradient>
        <linearGradient id={`water-grad-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8bbdd4" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#c8e6f0" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <rect
        x={cx - (c.capColor === "#b8966c" ? 8 : 10)}
        y="5"
        width={c.neckWidth - 4}
        height="18"
        rx="3"
        fill={c.capColor}
        style={{ transform: `translateX(${cx - (c.neckWidth - 4) / 2 - (cx - 10)}px)` }}
      />
      <rect
        x={cx - c.neckWidth / 2}
        y="5"
        width={c.neckWidth}
        height="18"
        rx="4"
        fill={c.capColor}
      />

      <rect
        x={cx - c.neckWidth / 2 + 2}
        y="23"
        width={c.neckWidth - 4}
        height="30"
        rx="3"
        fill={c.bodyColor}
        stroke={variant === "glass" ? "#8bbdd4" : "none"}
        strokeWidth={variant === "glass" ? 1 : 0}
      />

      <path
        d={`M${cx - c.neckWidth / 2 + 2} 53 
            Q${cx - c.neckWidth / 2 - 5} 70 ${cx - c.bodyWidth / 2} 85
            L${cx - c.bodyWidth / 2} ${c.height - 20}
            Q${cx - c.bodyWidth / 2} ${c.height - 5} ${cx - c.bodyWidth / 2 + 15} ${c.height - 5}
            L${cx + c.bodyWidth / 2 - 15} ${c.height - 5}
            Q${cx + c.bodyWidth / 2} ${c.height - 5} ${cx + c.bodyWidth / 2} ${c.height - 20}
            L${cx + c.bodyWidth / 2} 85
            Q${cx + c.neckWidth / 2 + 5} 70 ${cx + c.neckWidth / 2 - 2} 53
            Z`}
        fill={c.bodyColor}
        stroke={variant === "glass" ? "#8bbdd4" : "none"}
        strokeWidth={variant === "glass" ? 1.5 : 0}
      />

      <rect
        x={cx - c.bodyWidth / 2 + 5}
        y={c.height * 0.45}
        width={c.bodyWidth - 10}
        height={c.height * 0.2}
        rx="4"
        fill={c.labelColor}
        fillOpacity="0.5"
      />
      <text
        x={cx}
        y={c.height * 0.53}
        textAnchor="middle"
        fill="#1a2332"
        fontSize="7"
        fontFamily="serif"
        fontWeight="600"
        letterSpacing="1"
      >
        HimDhara
      </text>
      <text
        x={cx}
        y={c.height * 0.58}
        textAnchor="middle"
        fill="#1a2332"
        fontSize="4"
        fontFamily="sans-serif"
        letterSpacing="0.5"
        opacity="0.6"
      >
        HIMALAYAN WATER
      </text>

      <rect
        x={cx - c.bodyWidth / 2}
        y="85"
        width={c.bodyWidth}
        height={c.height - 105}
        rx="0"
        fill={`url(#bottle-grad-${variant})`}
        opacity="0.5"
      />

      {isHovered && (
        <>
          <circle cx={cx - 12} cy={120} r="2" fill="#8bbdd4" opacity="0.6">
            <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx={cx + 8} cy={150} r="1.5" fill="#8bbdd4" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx={cx - 5} cy={180} r="2.5" fill="#8bbdd4" opacity="0.5">
            <animate attributeName="opacity" values="0.5;0.15;0.5" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </motion.svg>
  );
}
