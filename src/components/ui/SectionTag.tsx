interface SectionTagProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionTag({ children, className = "" }: SectionTagProps) {
  return (
    <div
      className={`flex items-center gap-3 font-sans text-[0.6rem] tracking-[0.3em] uppercase text-gold mb-4 ${className}`}
    >
      <span className="w-[30px] h-px bg-gold inline-block" />
      {children}
    </div>
  );
}
