import type { SiteContent } from "../../content";

function TitleText({ text }: { text: string }) {
  if (!text.endsWith(".")) return <>{text}</>;
  return (
    <>
      {text.slice(0, -1)}
      <span className="title-dot">
        <span className="title-dot__period">.</span>
        <svg className="title-dot__star" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path d="M6 .5 7.4 4.6 11.5 6 7.4 7.4 6 11.5 4.6 7.4.5 6 4.6 4.6Z" fill="currentColor" />
        </svg>
      </span>
    </>
  );
}

export function SectionLabel({
  section,
}: {
  section: SiteContent["appsSection"] | SiteContent["approachSection"];
}) {
  return (
    <div className="section-head">
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard focus reveals the decorative title star */}
      <p className="section-title" tabIndex={0}>
        <span className="section-title__strong">
          <TitleText text={section.titleStrong} />
        </span>
        <span className="section-title__muted">
          <br />
          <TitleText text={section.titleMuted} />
        </span>
      </p>
    </div>
  );
}
