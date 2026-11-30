import { useEffect, useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { projects, type Project } from "@/data/config";
import SectionHeading from "./SectionHeading";

type SelectedProject = {
  project: Project;
  index: number;
};

export default function Projects() {
  const [selected, setSelected] = useState<SelectedProject | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="projects" className="container-mono py-24 md:py-32 overflow-x-clip">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects"
        description="Click any project card to inspect full details, technologies used, and links."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, index) => (
          <article
            key={p.title}
            role="button"
            tabIndex={0}
            style={{ transitionDelay: `${(index % 3) * 110}ms` }}
            onClick={() => setSelected({ project: p, index })}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelected({ project: p, index });
              }
            }}
            className={`${index % 2 === 0 ? "reveal-left" : "reveal-right"} group cursor-pointer flex flex-col rounded-xl border border-pink-500/20 bg-card/90 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/55 hover:shadow-[0_12px_30px_-12px_rgba(236,72,153,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500`}
          >
            <div className="aspect-[16/10] overflow-hidden bg-muted relative">
              <img
                src={p.image}
                alt={`${p.title} preview`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col flex-1 p-5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                {p.status && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full border border-pink-500/30 text-pink-500 dark:text-pink-400">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-pink-500 animate-pulse" />
                    {p.status}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-3">
                {p.description}
              </p>

              {/* Technologies used */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2.5 py-0.5 rounded-full border border-pink-500/20 bg-pink-500/5 text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Live Demo & GitHub Repository Links */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-pink-500/15 text-xs font-medium">
                {p.demo ? (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-pink-500 dark:text-pink-400 hover:underline underline-offset-4"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground/70">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </span>
                )}

                {p.github ? (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${p.title} GitHub repository`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground/60">
                    <Github className="h-4 w-4" />
                    GitHub
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Expanded Big Project Detail Card Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-pink-500/35 bg-card text-card-foreground shadow-[0_25px_70px_-15px_rgba(236,72,153,0.35)]"
          >
            {/* Top preview banner */}
            <div className="relative h-56 sm:h-72 md:h-80 w-full overflow-hidden bg-muted">
              <img
                src={selected.project.image}
                alt={`${selected.project.title} showcase`}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 h-9 w-9 inline-flex items-center justify-center rounded-full bg-background/80 backdrop-blur-md border border-border text-foreground hover:border-pink-500/60 hover:bg-background transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 pb-8 pt-2 sm:px-8 sm:pb-9">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                PROJECT {String(selected.index + 1).padStart(2, "0")}
              </p>
              <p className="font-mono text-xs sm:text-sm text-pink-500 dark:text-pink-400 mt-1.5">
                {selected.project.subtitle}
              </p>
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold mt-2 tracking-tight"
              >
                {selected.project.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {selected.project.description}
              </p>

              {/* Key Highlights */}
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selected.project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-pink-500 shrink-0 shadow-[0_0_8px_rgba(236,72,153,0.8)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies Used */}
              <div className="mt-6 pt-5 border-t border-pink-500/20">
                <p className="text-xs font-mono uppercase tracking-[0.15em] text-muted-foreground mb-3">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full border border-pink-500/30 bg-pink-500/10 text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {selected.project.demo ? (
                  <a
                    href={selected.project.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-pink-500 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-mono uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    LIVE DEMO
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    title="Live demo link will be added once deployed"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-pink-500/35 bg-pink-500/5 text-pink-500/75 dark:text-pink-400/75 text-xs font-mono uppercase tracking-wider"
                  >
                    LIVE DEMO
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                )}

                {selected.project.github ? (
                  <a
                    href={selected.project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-background/60 text-foreground text-xs font-mono uppercase tracking-wider hover:border-pink-500/50 hover:bg-pink-500/10 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GITHUB REPOSITORY
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border/60 text-muted-foreground/70 text-xs font-mono uppercase tracking-wider">
                    <Github className="h-4 w-4" />
                    GITHUB REPOSITORY
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
