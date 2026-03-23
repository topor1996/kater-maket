interface LogoProps {
  className?: string;
  variant?: 'color' | 'white';
}

export function Logo({ className = '', variant = 'color' }: LogoProps) {
  const color = variant === 'white' ? '#FFFFFF' : '#FF5722';
  
  return (
    <svg 
      width="48" 
      height="48" 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Boat body */}
      <path 
        d="M8 28C8 28 10 24 14 24C18 24 20 28 24 28C28 28 30 24 34 24C38 24 40 28 40 28L38 36C38 36 36 32 32 32C28 32 26 36 24 36C22 36 20 32 16 32C12 32 10 36 10 36L8 28Z" 
        fill={color}
      />
      
      {/* Main sail */}
      <path 
        d="M23 10L27 26H19L23 10Z" 
        fill={color}
      />
      
      {/* Left sail */}
      <path 
        d="M12 18L16 26L8 24L12 18Z" 
        fill={color}
        opacity="0.8"
      />
      
      {/* Right sail */}
      <path 
        d="M36 18L32 26L40 24L36 18Z" 
        fill={color}
        opacity="0.8"
      />
      
      {/* Wave accent */}
      <path 
        d="M6 38C6 38 8 36 10 36C12 36 14 38 16 38C18 38 20 36 22 36C24 36 26 38 28 38C30 38 32 36 34 36C36 36 38 38 40 38C42 38 44 36 46 36" 
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
