"use client";

export default function Background() {
  return (
    <>
      {/* Left Glow */}
      <div className="pointer-events-none absolute left-[-250px] top-[-250px] h-[650px] w-[650px] rounded-full bg-cyan-400/20 blur-[180px]" />

      {/* Right Glow */}
      <div className="pointer-events-none absolute right-[-250px] bottom-[-250px] h-[650px] w-[650px] rounded-full bg-blue-500/20 blur-[180px]" />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.45))]" />

      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </>
  );
}