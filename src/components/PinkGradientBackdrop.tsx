export default function PinkGradientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle responsive vertical pink gradient guide lines */}
      <div className="mx-auto h-full max-w-5xl px-6 sm:px-8 relative">
        <div className="absolute inset-y-0 left-3 sm:left-6 w-px bg-gradient-to-b from-transparent via-pink-500/20 to-transparent" />
        <div className="absolute inset-y-0 right-3 sm:right-6 w-px bg-gradient-to-b from-transparent via-fuchsia-500/20 to-transparent" />
      </div>

      {/* Soft ambient radial pink glows */}
      <div className="absolute -top-32 -right-24 h-80 w-80 sm:h-[28rem] sm:w-[28rem] rounded-full bg-pink-500/10 blur-3xl" />
      <div className="absolute top-1/2 -left-32 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />
    </div>
  );
}
