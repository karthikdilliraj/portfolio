export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="aurora animate-drift-a -top-[18%] left-[6%] h-[46vw] max-h-[640px] w-[46vw] max-w-[640px]"
        style={{ background: 'var(--glow-1)' }}
      />
      <div
        className="aurora animate-drift-b top-[24%] right-[-10%] h-[42vw] max-h-[620px] w-[42vw] max-w-[620px]"
        style={{ background: 'var(--glow-2)' }}
      />
      <div
        className="aurora animate-drift-c bottom-[-18%] left-[26%] h-[40vw] max-h-[560px] w-[40vw] max-w-[560px]"
        style={{ background: 'var(--glow-3)' }}
      />
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className="noise absolute inset-0" />
    </div>
  );
}
