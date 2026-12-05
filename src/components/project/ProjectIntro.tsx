import type { Project } from '@/types/content';

interface ProjectIntroProps {
  project: Project;
}

/**
 * Case-study title and copy. Projects can ship before their final copy is
 * written, so an empty description falls back to a short, honest placeholder.
 */
export function ProjectIntro({ project }: ProjectIntroProps) {
  const paragraphs = (project.description ?? [])
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <header>
      <h1 className="text-h1 font-bold text-heading">{project.title}</h1>

      {project.category ? (
        <h2 className="mt-3 text-body font-semibold text-balance text-accent">
          {project.category}
        </h2>
      ) : null}

      {project.credit ? (
        <p className="mt-2 text-small text-muted">
          Project by: <span className="font-medium text-copy">{project.credit}</span>
        </p>
      ) : null}

      {paragraphs.length > 0 ? (
        <div className="mt-8 max-w-[66rem] space-y-4 text-body text-copy md:mt-10">
          {paragraphs.map((paragraph, index) => (
            <p key={`${project.id}-paragraph-${index}`}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <p className="mt-8 max-w-[66rem] text-body text-copy md:mt-10">
          The full case study for this project is coming soon.
        </p>
      )}
    </header>
  );
}
