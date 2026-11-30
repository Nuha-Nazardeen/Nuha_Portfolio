import { socials, site } from "@/data/config";

export default function Footer() {
  return (
    <footer>
      <div className="hairline" />
      <div className="container-mono py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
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
        </div>
      </div>
    </footer>
  );
}
