import { useEffect, useState } from "react";
import { ArrowDownToLine, Mail } from "lucide-react";
import { site } from "@/data/config";

const STATUS_TEXT = "Available for work";
const NAME_TEXT = site.name;
const ROLE_TEXT = `${site.role.trim()}.`;

export default function Hero() {
  const [statusCount, setStatusCount] = useState(0);
  const [nameCount, setNameCount] = useState(0);
  const [roleCount, setRoleCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setStatusCount(STATUS_TEXT.length);
      setNameCount(NAME_TEXT.length);
      setRoleCount(ROLE_TEXT.length);
      return;
    }

    let phase: "status" | "name" | "role" | "done" = "status";
    let s = 0;
    let n = 0;
    let r = 0;

    const timer = window.setInterval(() => {
      if (phase === "status") {
        s += 1;
        setStatusCount(s);
        if (s >= STATUS_TEXT.length) phase = "name";
      } else if (phase === "name") {
        n += 1;
        setNameCount(n);
        if (n >= NAME_TEXT.length) phase = "role";
      } else if (phase === "role") {
        r += 1;
        setRoleCount(r);
        if (r >= ROLE_TEXT.length) {
          phase = "done";
          window.clearInterval(timer);
        }
      }
    }, 45);

    return () => window.clearInterval(timer);
  }, []);

  const typingStatus = statusCount < STATUS_TEXT.length;
  const typingName = !typingStatus && nameCount < NAME_TEXT.length;

  return (
    <section id="top" className="container-mono pt-20 pb-24 md:pt-32 md:pb-36 overflow-x-clip">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left: Intro & Actions */}
        <div className="lg:col-span-7 reveal-left">
          <p className="text-sm text-muted-foreground mb-6 flex items-center gap-2 min-h-[1.25rem]">
            <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 animate-pulse" />
            <span>
              {STATUS_TEXT.slice(0, statusCount)}
              {typingStatus && (
                <span aria-hidden="true" className="ml-0.5 text-pink-500 animate-blink-cursor">
                  /
                </span>
              )}
            </span>
          </p>
          <h1
            aria-label={`${NAME_TEXT} ${ROLE_TEXT}`}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-semibold leading-[1.05] mb-6 min-h-[2.2em]"
          >
            <span className="block">
              {NAME_TEXT.slice(0, nameCount)}
              {typingName && (
                <span aria-hidden="true" className="ml-1 text-pink-500 font-normal animate-blink-cursor">
                  /
                </span>
              )}
            </span>
            <span className="block text-muted-foreground font-normal">
              {ROLE_TEXT.slice(0, roleCount)}
              {!typingStatus && !typingName && (
                <span
                  aria-hidden="true"
                  className="ml-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent font-light animate-blink-cursor"
                >
                  /
                </span>
              )}
            </span>
          </h1>
          <p className="max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed mb-10">
            {site.bio}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 text-white text-sm font-medium shadow-md shadow-pink-500/20 hover:opacity-90 transition-opacity"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
            <a
              href={site.cvUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-pink-500/40 text-sm font-medium hover:bg-pink-500/10 transition-colors"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </div>

        {/* Right: Round Portrait Frame with Pink Gradient Outlines */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="reveal-right animate-float-slow relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
            {/* Soft ambient pink glow behind frame */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-pink-500/30 via-rose-400/20 to-fuchsia-500/30 blur-2xl"
            />

            {/* Offset outer round pink-gradient outline frame */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 320"
              className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] -translate-x-2 -translate-y-2"
              fill="none"
            >
              <defs>
                <linearGradient id="frame-outline-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="50%" stopColor="#f472b6" />
                  <stop offset="100%" stopColor="#d946ef" />
                </linearGradient>
              </defs>
              <circle
                cx="160"
                cy="160"
                r="148"
                stroke="url(#frame-outline-grad-1)"
                strokeWidth="1.75"
                strokeOpacity="0.85"
              />
            </svg>

            {/* Secondary opposite offset dashed round outline */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 320"
              className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] translate-x-2 translate-y-2"
              fill="none"
            >
              <defs>
                <linearGradient id="frame-outline-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <circle
                cx="160"
                cy="160"
                r="148"
                stroke="url(#frame-outline-grad-2)"
                strokeWidth="1.5"
                strokeDasharray="10 8"
                strokeOpacity="0.55"
              />
            </svg>

            {/* Main round pink-gradient frame + profile photo */}
            <div className="relative h-full w-full rounded-full bg-gradient-to-tr from-pink-500 via-rose-400 to-fuchsia-500 p-[3px] shadow-[0_0_45px_-10px_rgba(236,72,153,0.55)]">
              <div className="h-full w-full rounded-full bg-background p-[4px]">
                <img
                  src={site.avatar}
                  alt={site.name}
                  className="h-full w-full rounded-full object-cover object-[28%_22%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
