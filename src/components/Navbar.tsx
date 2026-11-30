import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { nav, site, socials } from "@/data/config";

export default function Navbar() {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/75">
      <div className="container-mono flex h-16 items-center justify-between">
        <a href="#top" className="font-display font-semibold tracking-tight text-base">
          {site.name.split(" ")[0]}<span className="text-muted-foreground">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {socials.map(({ name, href, Icon }) => {
            const isMail = href.startsWith("mailto:");
            return (
              <a
                key={name}
                href={href}
                aria-label={isMail ? `Email ${site.email}` : name}
                title={isMail ? site.email : name}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer noopener"}
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-pink-500/30 text-muted-foreground hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-500/10 transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-pink-500/30 hover:bg-pink-500/10 transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <div className="hairline" />
    </header>
  );
}
