import React from "react";

interface LogoProps {
  className?: string;
  iconSize?: number;
  hideText?: boolean;
}

export const LogoIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 32,
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block ${className}`}
    >
      {/* Outer Shield Outline */}
      <path
        d="M50 12C68 18 80 22 84 26C88 30 88 56 80 72C72 88 58 92 50 94C42 92 28 88 20 72C12 56 12 30 16 26C20 22 32 18 50 12Z"
        stroke="#00FF88"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="glow-border-green"
      />
      
      {/* Inner Shield Overlay */}
      <path
        d="M50 20C63 24 72 27 75 30C78 33 78 52 72 65C66 78 55 81 50 83C45 81 34 78 28 65C22 52 22 33 25 30C28 27 37 24 50 20Z"
        fill="url(#shieldGrad)"
        opacity="0.15"
      />

      {/* Wallet Inside Shield */}
      <rect
        x="33"
        y="42"
        width="34"
        height="22"
        rx="4"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <path
        d="M67 48H55C53.3431 48 52 49.3431 52 51C52 52.6569 53.3431 54 55 54H67"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="58" cy="51" r="2" fill="#00FF88" />

      {/* AI Circuit Lines */}
      {/* Top Node */}
      <circle cx="50" cy="30" r="3" fill="#00FF88" className="animate-pulse" />
      <path d="M50 33V38" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
      
      {/* Bottom Left Node */}
      <circle cx="28" cy="70" r="3" fill="#00FF88" />
      <path d="M33 60L29 68" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
      
      {/* Bottom Right Node */}
      <circle cx="72" cy="70" r="3" fill="#00FF88" />
      <path d="M67 60L71 68" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />

      {/* Gradients */}
      <defs>
        <linearGradient id="shieldGrad" x1="50" y1="12" x2="50" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00FF88" />
          <stop offset="1" stopColor="#00FF88" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  className = "",
  iconSize = 36,
  hideText = false,
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoIcon size={iconSize} />
      {!hideText && (
        <span className="font-sans text-xl font-bold tracking-tight text-white select-none">
          Sentinel{" "}
          <span className="text-accent-green glow-text-green font-extrabold">
            Wallet AI
          </span>
        </span>
      )}
    </div>
  );
};

export const LoadingLogo: React.FC<{ size?: number; className?: string }> = ({
  size = 64,
  className = "",
}) => {
  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      <div className="relative">
        <LogoIcon size={size} className="animate-pulse" />
        <div
          className="absolute inset-0 rounded-full border-t-2 border-r-2 border-accent-green animate-spin"
          style={{ width: size, height: size, margin: "auto" }}
        />
      </div>
      <div className="text-sm font-semibold tracking-widest text-accent-green glow-text-green animate-pulse uppercase">
        Initializing Secure Agent Context...
      </div>
    </div>
  );
};
