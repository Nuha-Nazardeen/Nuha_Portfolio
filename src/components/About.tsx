import { about, site } from "@/data/config";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="container-mono py-24 md:py-32 overflow-x-clip">
      <SectionHeading eyebrow="Bio" title="About" />
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Tall rectangular portrait frame */}
        <div className="md:col-span-5 flex justify-center md:justify-start">
          <div className="reveal-left relative w-full max-w-xs sm:max-w-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 -translate-x-2 translate-y-2 rounded-2xl border border-pink-500/40"
            />
            <div className="relative rounded-2xl bg-gradient-to-tr from-pink-500 via-rose-400 to-fuchsia-500 p-[2px] shadow-[0_0_35px_-12px_rgba(236,72,153,0.4)]">
              <div className="overflow-hidden rounded-[14px] bg-background aspect-[3/4]">
                <img
                  src={site.avatar}
                  alt={site.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Bio & details */}
        <div className="md:col-span-7 reveal-right space-y-8" style={{ transitionDelay: "120ms" }}>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-pink-500/20 text-sm">
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="font-medium mt-0.5">{site.location}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="font-medium mt-0.5 break-all">
                <a href={`mailto:${site.email}`} className="hover:underline underline-offset-4">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Status</dt>
              <dd className="font-medium mt-0.5">Open to opportunities</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
