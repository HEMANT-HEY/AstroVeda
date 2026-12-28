export default function CosmicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAF5EE]"
    >
      {/* Subtle warm ivory, morning gold & soft lavender ambient washes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 50% at 88% 12%, rgba(214, 173, 96, 0.16) 0%, transparent 62%)," +
            "radial-gradient(ellipse 65% 45% at 12% 38%, rgba(104, 76, 150, 0.07) 0%, transparent 65%)," +
            "radial-gradient(ellipse 60% 45% at 75% 88%, rgba(182, 138, 57, 0.09) 0%, transparent 65%)," +
            "linear-gradient(180deg, #FAF5EE 0%, #F7F0E6 55%, #FAF5EE 100%)",
        }}
      />
    </div>
  );
}
