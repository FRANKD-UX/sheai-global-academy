/** Original ten-part SHE.AI weave, extracted from the source Passport artwork. */
export function BrandWeave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="-52 -52 104 104"
      fill="currentColor"
      aria-hidden="true"
    >
      {[
        "0.0,-16.0 8.5,-32.0 0.0,-50.0 -8.5,-32.0",
        "9.4,-12.9 25.7,-20.9 29.4,-40.5 11.9,-30.9",
        "15.2,-4.9 33.1,-1.8 47.6,-15.5 27.8,-18.0",
        "15.2,4.9 27.8,18.0 47.6,15.5 33.1,1.8",
        "9.4,12.9 11.9,30.9 29.4,40.5 25.7,20.9",
        "0.0,16.0 -8.5,32.0 0.0,50.0 8.5,32.0",
        "-9.4,12.9 -25.7,20.9 -29.4,40.5 -11.9,30.9",
        "-15.2,4.9 -33.1,1.8 -47.6,15.5 -27.8,18.0",
        "-15.2,-4.9 -27.8,-18.0 -47.6,-15.5 -33.1,-1.8",
        "-9.4,-12.9 -11.9,-30.9 -29.4,-40.5 -25.7,-20.9",
      ].map((points) => (
        <polygon key={points} points={points} />
      ))}
      <circle r="6.5" />
    </svg>
  );
}
