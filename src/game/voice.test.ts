import { describe, expect, it, onTestFinished } from 'vitest';
import { CARE, MEADOW_VOICE, PERSONALITIES, PERSONALITY_IDS, VOICE, type PersonalityId } from './content';
import { collectGift, letItStay } from './friends';
import { fillPetal } from './petals';
import { newGame } from './state';
import { GIFT_MS, P, PACE, RADISH_GROWN_MS, RADISH_READY_MS, T0, mother, ok, seq, withFriend, withMothers, withReady } from './testing';
import {
  firstOfPersonality, friendVoice, hearFriend, hearMother, hearNewestRoots, isNewLine, motherVoice, spokenText, voiceBubbles, voiceText,
} from './voice';

/** The kept plant on the start plot and their latest line at `t`. */
const lineAt = (s: ReturnType<typeof withFriend>['s'], t: number) => friendVoice(s.plots[P]!, s.plots[P]!.friend!, t);

describe('a kept plant’s latest line (D50)', () => {
  it('is being named, right after they’re kept', () => {
    const { s, at } = withFriend();
    expect(lineAt(s, at)).toEqual({ moment: 'named', at });
  });

  it('turns to growing up, then to being ready, as time passes', () => {
    const { s, at } = withFriend();
    expect(lineAt(s, at + RADISH_GROWN_MS - 1).moment).toBe('named');
    expect(lineAt(s, at + RADISH_GROWN_MS)).toEqual({ moment: 'grown', at: at + RADISH_GROWN_MS });
    expect(lineAt(s, at + RADISH_READY_MS)).toEqual({ moment: 'ready', at: at + RADISH_READY_MS });
  });

  it('says thanks for their first gift only', () => {
    const { s, at } = withFriend();
    const first = ok(collectGift(s, P, at + GIFT_MS, PACE, seq(0.1)));
    expect(lineAt(first, at + GIFT_MS)).toEqual({ moment: 'firstGift', at: at + GIFT_MS });
    const second = ok(collectGift(first, P, at + 2 * GIFT_MS, PACE, seq(0.1)));
    expect(lineAt(second, at + 2 * GIFT_MS)).toEqual({ moment: 'firstGift', at: at + GIFT_MS });
  });

  it('says thanks for watering; the newest moment wins, whatever it is', () => {
    CARE.enabled = true; // care is off for test 2 (D95)
    onTestFinished(() => { CARE.enabled = false; });
    const { s, at } = withFriend();
    const open = { ...s, water: { amount: 50, updatedAt: at }, watering: 'open' as const };
    const watered = ok(fillPetal(open, P, 'water', at + 10));
    expect(lineAt(watered, at + 10)).toEqual({ moment: 'watered', at: at + 10 });
    expect(lineAt(watered, at + RADISH_GROWN_MS).moment).toBe('grown');
    const t = at + RADISH_GROWN_MS + 10;
    const again = ok(fillPetal(ok(collectGift(watered, P, t, PACE, seq(0.1))), P, 'water', t + 10));
    expect(lineAt(again, t + 10)).toEqual({ moment: 'watered', at: t + 10 });
  });
});

describe('a rooted plant’s line (D50)', () => {
  it('is putting down roots, or the napping line while they nap', () => {
    const m = mother(0, { pausedAt: T0 + 50 });
    expect(motherVoice(m, 'drinking')).toEqual({ moment: 'roots', at: m.graduatedAt });
    expect(motherVoice(m, 'resting')).toEqual({ moment: 'roots', at: m.graduatedAt });
    expect(motherVoice(m, 'napping')).toEqual({ moment: 'napping', at: T0 + 50 });
  });
});

describe('hearing a line', () => {
  it('a line is new until heard; an older one stays heard', () => {
    const { s, at } = withFriend();
    expect(isNewLine(lineAt(s, at), s.plots[P]!.friend!.heard)).toBe(true);
    const heard = hearFriend(s, P, at);
    expect(isNewLine(lineAt(heard, at), heard.plots[P]!.friend!.heard)).toBe(false);
    expect(isNewLine(lineAt(heard, at + RADISH_GROWN_MS), heard.plots[P]!.friend!.heard)).toBe(true);
    expect(hearFriend(heard, P, at - 1)).toBe(heard);
  });

  it('the voice toast hears the newest rooted plant’s roots line, so the meadow doesn’t replay it', () => {
    const s = withMothers(2);
    const heard = hearNewestRoots(s);
    const newest = heard.mothers![1];
    expect(isNewLine(motherVoice(newest, 'drinking'), newest.heard)).toBe(false);
    expect(heard.mothers![0].heard).toBeUndefined();
    expect(hearNewestRoots(newGame(T0))).toEqual(newGame(T0));
  });

  it('marks a rooted plant, and ignores tiles and indexes with no one', () => {
    const s = withMothers(1);
    expect(hearMother(s, 0, T0).mothers![0].heard).toBe(T0);
    expect(hearMother(s, 3, T0)).toBe(s);
    expect(hearFriend(s, P, T0)).toBe(s);
  });
});

describe('which bubbles show', () => {
  it('the first meeting shows two beats while new, then only who they are', () => {
    expect(voiceBubbles('named', true)).toEqual(['named', 'intro']);
    expect(voiceBubbles('named', false)).toEqual(['intro']);
    expect(voiceBubbles('watered', true)).toEqual(['watered']);
  });
});

describe('the words', () => {
  it('has every line for every personality (spicy and the raise\'s lines too), and the Meadow\'s over them', () => {
    const everyone = Object.keys(PERSONALITIES) as PersonalityId[];
    for (const lines of [...Object.values(VOICE), ...Object.values(MEADOW_VOICE)]) for (const p of everyone) expect(lines![p]).toBeTruthy();
    expect(PERSONALITY_IDS).toEqual(['eager', 'generous']); // the normal game never rolls spicy
  });

  it('a build\'s own lines replace VOICE\'s (the Meadow\'s intro says no Coins or Honey)', () => {
    const meadow = { ...VOICE, ...MEADOW_VOICE };
    expect(voiceText('intro', 'eager', 'Pip', meadow)).toBe('I want to be big already!');
    expect(Object.values(MEADOW_VOICE).flatMap((l) => Object.values(l!)).join(' ')).not.toMatch(/Coins|Honey/);
  });

  it('puts their name in, and drops a leading name for screen readers', () => {
    expect(voiceText('named', 'generous', 'Pip')).toBe('Pip. I like that. Thank you.');
    expect(spokenText('named', 'generous', 'Pip')).toBe('I like that. Thank you.');
    expect(spokenText('named', 'eager', 'Pip')).toBe('That’s me!');
    expect(spokenText('roots', 'generous', 'Pip')).toBe('So much room. Thank you for all of it.');
  });
});

describe('meeting a personality for the first time', () => {
  it('is new for the first of each personality only', () => {
    const { s, at } = withFriend('radish', 0); // Eager
    expect(firstOfPersonality(s, s.plots[P]!.friend!)).toBe(true);
    const second = ok(letItStay(withReady('radish').s, P, at + 1, PACE, seq(0, 0, 0)));
    const both = { ...second, plots: second.plots.map((p, i) => (i === P - 1 ? s.plots[P] : p)) };
    expect(firstOfPersonality(both, both.plots[P]!.friend!)).toBe(false);
    expect(firstOfPersonality(both, both.plots[P - 1]!.friend!)).toBe(true);
  });

  it('isn’t new once someone in the meadow has it', () => {
    const { s } = withFriend('radish', 0);
    expect(firstOfPersonality({ ...s, mothers: [mother(0)] }, s.plots[P]!.friend!)).toBe(false);
  });
});
