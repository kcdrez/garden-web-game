/** The meeting book: 6 looks x 4 personalities. A cell fills when that friend joins; no counts. */
import { START_FRIENDS, type Friend, type Personality } from './juggleTendWorld';

export type Book = Record<string, string>;
export const BOOK_LOOKS = START_FRIENDS.map((f) => f.emoji).filter((e, i, all) => all.indexOf(e) === i);
export const BOOK_ROWS: Personality[] = ['panicker', 'stoic', 'sulker', 'patient'];

export const bookKey = (look: string, personality: Personality) => `${look}|${personality}`;
export const friendKey = (f: Friend) => bookKey(f.emoji, f.personality);

export const START_BOOK: Book = Object.fromEntries(START_FRIENDS.map((f) => [friendKey(f), f.name]));

/** Add friends to the book; returns the book and which cells are newly filled (for the pulse). */
export function fillBook(book: Book, born: Friend[]): { book: Book; fresh: string[] } {
  const added = born.filter((f) => !book[friendKey(f)]);
  return { book: { ...book, ...Object.fromEntries(added.map((f) => [friendKey(f), f.name])) }, fresh: added.map(friendKey) };
}
