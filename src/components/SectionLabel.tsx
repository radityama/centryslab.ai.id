import type { SiteContent } from "../../content";

export function SectionLabel({
  section,
}: {
  section: SiteContent["appsSection"] | SiteContent["approachSection"];
}) {
  return (
    <div className="section-head">
      <p className="section-title">
        <span className="section-title__strong">{section.titleStrong}</span>
        <span className="section-title__muted">
          <br />
          {section.titleMuted}
        </span>
      </p>
    </div>
  );
}
