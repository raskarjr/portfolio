import { Reveal } from "./reveal";

export function PageHeader({
  label,
  title,
  titleAccent,
  intro,
}: {
  label: string;
  title: string;
  titleAccent?: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {label}
        </p>
        <h1 className="mt-4 text-5xl font-medium tracking-tight md:text-7xl">
          {title}
          {titleAccent && (
            <>
              {" "}
              <em className="font-serif italic">{titleAccent}</em>
            </>
          )}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {intro}
          </p>
        )}
      </Reveal>
    </div>
  );
}
