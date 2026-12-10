// Undo for actions that act at once instead of asking first (D31/#28). Pure: no React, no browser.

/** What Undo needs: the state from just before the action, and the change count right after it. */
export interface UndoTicket<S> {
  before: S;
  at: number;
}

/** A ticket for the change just made; `changes` is the count after that change. */
export const undoTicket = <S>(before: S, changes: number): UndoTicket<S> => ({ before, at: changes });

/** The state to go back to, or null once anything else has changed (so Undo never reverts a later action). */
export const undoState = <S>(ticket: UndoTicket<S>, changes: number): S | null =>
  ticket.at === changes ? ticket.before : null;
