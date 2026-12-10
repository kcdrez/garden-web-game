// Words around a kept plant's voice (D50). The lines themselves live in content.ts (VOICE).

/** A line as it shows in a bubble: in curly quotes. */
export const quoted = (line: string): string => `“${line}”`;

/** A line as screen readers hear it: `Pip says: I like that. Thank you.` */
export const saysText = (name: string, spoken: string): string => `${name} says: ${spoken}`;
