export function FluidBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden overflow-x-clip"
    >
      <div className="bg-architectural-grid absolute inset-0 opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#060607]/70 via-[#060607]/50 to-[#060607]/88" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(6,6,7,0.68)_100%)]" />
    </div>
  );
}
