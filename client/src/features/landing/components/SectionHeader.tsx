export interface SectionHeaderProps {
  title: string;
  copy?: string;
  eyebrow?: string;
}

export function SectionHeader({ title, copy, eyebrow }: SectionHeaderProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
      {eyebrow && (
        <p className="text-xs font-bold tracking-wider text-primary-500 uppercase">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {copy && <p className="text-base text-text-secondary sm:text-lg">{copy}</p>}
    </div>
  );
}
