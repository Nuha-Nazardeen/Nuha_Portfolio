export default function PinkGradientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Soft ambient radial pink glows */}
      <div className="absolute -top-32 -right-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-pink-500/10 blur-3xl" />
      <div className="absolute top-1/2 -left-32 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
    </div>
  );
}
