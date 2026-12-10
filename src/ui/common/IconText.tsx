import { iconParts } from './iconParts';

/**
 * A line of text whose emoji read at the inline-icon size (#150, style guide §5): at least 20px and 1.4× the
 * text, without making the line taller. One span, so in a flex column the line stays one item. Screen readers
 * hear the same text.
 */
export function IconText({ text }: { text: string }) {
  return (
    <span>
      {iconParts(text).map((p, i) => (p.icon ? <span key={i} className="ic">{p.text}</span> : p.text))}
    </span>
  );
}
