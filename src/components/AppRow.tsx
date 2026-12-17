import type { AppContent } from "../../content";

function AppIcon({ app }: { app: AppContent }) {
  return (
    <img
      className="app-icon"
      src={app.icon.src}
      alt={app.icon.alt}
      width={42}
      height={42}
      loading="lazy"
      decoding="async"
      style={{ borderRadius: app.icon.radius }}
    />
  );
}

export function AppRow({ app }: { app: AppContent }) {
  if (app.status === "coming-soon") {
    return (
      <article className="app-card app-card--row">
        <AppIcon app={app} />
        <div className="app-copy">
          <p className="app-name">{app.name}</p>
          <p className="app-desc">{app.tagline}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="app-card">
      <div className="app-row">
        <AppIcon app={app} />
        <div className="app-copy">
          <a className="app-name" href={app.site.href} target="_blank" rel="noopener noreferrer">
            {app.name}
          </a>
          <p className="app-desc">{app.tagline}</p>
        </div>
      </div>
      <div className="btn-row">
        <a
          className="btn btn--icon"
          href={app.site.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={app.site.label}
        >
          <img
            src="/assets/icons/icon-external.svg"
            alt=""
            width={16}
            height={16}
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>
    </article>
  );
}
