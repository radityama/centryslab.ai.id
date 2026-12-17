import type { PrincipleContent } from "../../content";

export function PrincipleItem({ principle }: { principle: PrincipleContent }) {
  return (
    <article className="principle">
      <img
        className="principle__icon"
        src={principle.icon.src}
        alt={principle.icon.alt}
        width={principle.icon.width}
        height={principle.icon.height}
        loading="lazy"
        decoding="async"
      />
      <p className="principle__text">
        <span className="principle__label">{principle.label} </span>
        <span className="principle__body">{principle.body}</span>
      </p>
    </article>
  );
}
