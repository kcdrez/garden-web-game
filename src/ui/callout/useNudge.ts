import type { Resource } from '../header/labels';
import { useCallout, type CalloutInfo } from './useCallout';
import { usePulse } from './usePulse';

/** Show a callout at `target`; `short` is the currency you lack, which pulses in the top bar. */
export type Nudge = (target: Element, info: CalloutInfo, short?: Resource) => void;

/** Replay the "not yet" shake and ring on the tapped thing (a DOM mark, so any element can take it). */
export function markNudged(target: Element) {
  target.removeAttribute('data-nudged');
  void (target as HTMLElement).offsetWidth; // restart the CSS animation
  target.setAttribute('data-nudged', '');
}

/**
 * Every tap answers where you tapped (R2 #14/#15): `explain` shows a callout; `nudge` also marks the
 * target and pulses the missing currency; `pulseResource` pulses one alone.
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
  return { shown: callout.shown, pulse, pulseResource, explain: callout.show, nudge, hide, hold: callout.hold };
}
