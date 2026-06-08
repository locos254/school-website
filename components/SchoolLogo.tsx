interface SchoolLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export default function SchoolLogo({ size = 48, showText = false, className = "" }: SchoolLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Bridan Sinendet Comprehensive School Logo"
      >
        {/* Shield background */}
        <path
          d="M40 4 L72 18 L72 48 Q72 66 40 76 Q8 66 8 48 L8 18 Z"
          fill="#6B1B2E"
          stroke="#C8960C"
          strokeWidth="2"
        />
        {/* Inner shield border */}
        <path
          d="M40 11 L65 23 L65 47 Q65 61 40 70 Q15 61 15 47 L15 23 Z"
          fill="none"
          stroke="#C8960C"
          strokeWidth="1"
          opacity="0.6"
        />
        {/* Open book icon */}
        <path d="M27 32 L40 30 L53 32 L53 48 L40 46 L27 48 Z" fill="none" stroke="#C8960C" strokeWidth="1.5" />
        <line x1="40" y1="30" x2="40" y2="46" stroke="#C8960C" strokeWidth="1.5" />
        {/* Left page lines */}
        <line x1="29" y1="35" x2="38" y2="34" stroke="#C8960C" strokeWidth="0.8" opacity="0.8" />
        <line x1="29" y1="38" x2="38" y2="37" stroke="#C8960C" strokeWidth="0.8" opacity="0.8" />
        <line x1="29" y1="41" x2="38" y2="40" stroke="#C8960C" strokeWidth="0.8" opacity="0.8" />
        {/* Right page lines */}
        <line x1="42" y1="34" x2="51" y2="35" stroke="#C8960C" strokeWidth="0.8" opacity="0.8" />
        <line x1="42" y1="37" x2="51" y2="38" stroke="#C8960C" strokeWidth="0.8" opacity="0.8" />
        <line x1="42" y1="40" x2="51" y2="41" stroke="#C8960C" strokeWidth="0.8" opacity="0.8" />
        {/* Star/torch at top */}
        <path d="M40 16 L41.5 21 L44 18.5 L42.5 22 L46 22 L43 24 L44.5 28 L40 26 L35.5 28 L37 24 L34 22 L37.5 22 L36 18.5 L38.5 21 Z" fill="#C8960C" />
        {/* EST text */}
        <text x="40" y="56" textAnchor="middle" fontSize="5.5" fill="#C8960C" fontFamily="serif" fontWeight="bold" letterSpacing="1">EST.</text>
        <text x="40" y="63" textAnchor="middle" fontSize="5" fill="#FFFFFF" fontFamily="serif" letterSpacing="0.5">2012</text>
      </svg>
      {showText && (
        <div className="flex flex-col">
          <span className="font-heading font-bold text-sm leading-tight text-[#6B1B2E]">BRIDAN SINENDET</span>
          <span className="font-heading text-xs text-[#C8960C] font-semibold leading-tight">COMPREHENSIVE SCHOOL</span>
        </div>
      )}
    </div>
  );
}
