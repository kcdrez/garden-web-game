import type { Resource } from '../header/labels';
import { tokenMs } from '../messageTimes';
import { useCallout, type CalloutInfo } from './useCallout';
import { usePulse } from './usePulse';

/** Show a callout at `target`; `short` is the currency you lack, which pulses in the top bar. */
export type Nudge = (target: Element, info: CalloutInfo, short?: Resource) => void;

/** The nudge without a callout, for a control that already says why on itself. */
export type Block = (target: Element, short?: Resource) => void;

/**
 * Replay the "not yet" shake and ring on the tapped thing (a DOM mark, so any element can take it). `flash`: no callout
 * comes, so a button's subline (which says why) flashes once instead (audit item 1 B).
 */
export function markNudged(target: Element, flash = false) {
  target.removeAttribute('data-nudged');
  void (target as HTMLElement).offsetWidth; // restart the CSS animation
  target.setAttribute('data-nudged', flash ? 'flash' : '');
}

/** Mark the tapped thing as nudged, and let the ring go once the pulse is over (no callout will take it away). */
function markNudgedBriefly(target: Element) {
  markNudged(target, true);
  setTimeout(() => target.removeAttribute('data-nudged'), tokenMs('--dur-pulse'));
}

/**
 * Every tap answers where you tapped (R2 #14/#15): `explain` shows a callout; `nudge` also marks the
 * target and pulses the missing currency; `block` is the nudge without a callout (audit item 1 B: the
 * control says why itself); `pulseResource` pulses one alone.
 */
export function useNudge() {
  const callout = useCallout();
  const { pulse, pulseResource } = usePulse();
  const hide = () => {
    callout.shown?.target.removeAttribute('data-nudged');
    callout.hide();
  };
  const nudge: Nudge = (target, info, short) => {
    hide();
    markNudged(target);
    callout.show(target, info);
    if (short) pulseResource(short);
  };
  const block: Block = (target, short) => {
    hide();
    markNudgedBriefly(target);
    if (short) pulseResource(short);
  };
  return { shown: callout.shown, pulse, pulseResource, explain: callout.show, nudge, block, hide, hold: callout.hold };
}
