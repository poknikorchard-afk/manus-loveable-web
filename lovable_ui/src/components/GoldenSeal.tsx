const GoldenSeal = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`animate-seal-rotate ${className}`}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        <defs>
          <path
            id="circlePath"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="hsl(40 48% 56%)"
          strokeWidth="1"
        />
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="hsl(40 48% 56% / 0.3)"
          strokeWidth="0.5"
        />
        <text
          fill="hsl(40 48% 56%)"
          fontSize="7.5"
          fontFamily="Cormorant Garamond, serif"
          fontWeight="500"
          letterSpacing="2"
        >
          <textPath href="#circlePath">
            1,000 ACRE CERTIFIED ORIGIN • ESTATE BOTTLED •
          </textPath>
        </text>
        <text
          x="50"
          y="48"
          textAnchor="middle"
          fill="hsl(40 48% 56%)"
          fontSize="10"
          fontFamily="Cormorant Garamond, serif"
          fontWeight="600"
        >
          DGE
        </text>
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fill="hsl(40 48% 56% / 0.6)"
          fontSize="5"
          fontFamily="Cormorant Garamond, serif"
          fontWeight="400"
          letterSpacing="3"
        >
          PREMIUM
        </text>
      </svg>
    </div>
  );
};

export default GoldenSeal;
