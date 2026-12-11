import { CALL_BEE_BACK_WORDS } from './labels';

/** `Call the bee back` (D213): on the seed's card and either parent's sheet while a bee works; one tap, with Undo. */
export const CallBeeBackButton = ({ spot, onCall }: { spot: number; onCall(spot: number): void }) => (
  <button className="wide sub" data-action="call-bee-back" data-spot={spot} onClick={() => onCall(spot)}>{CALL_BEE_BACK_WORDS}</button>
);
