export function FluidBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] select-none overflow-hidden overflow-x-clip"
    >
      <div className="bg-architectural-grid absolute inset-0 opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#060607]/25 via-[#060607]/20 to-[#060607]/95" />
    </div>
  );
}
