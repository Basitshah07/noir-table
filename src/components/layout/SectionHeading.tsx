type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
        <span aria-hidden="true" className="h-px w-10 bg-gold" />
        {eyebrow}
        {align === "center" && <span aria-hidden="true" className="h-px w-10 bg-gold" />}
      </p>
      <h2 className="font-display text-4xl leading-tight font-semibold text-white sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
