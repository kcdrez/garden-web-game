// The words and icons of the dew comparison test (kinds, marks, modes). All of it is
// [PLACEHOLDER: names and icons come later; marks differ in kind, never better or worse; no numbers].

export type Mode = 'tap' | 'catch' | 'pick';
export type DropKind = 'cool' | 'plain' | 'bright';
export type Mark = 'quick' | 'together' | 'patient';

/** [PLACEHOLDER: icons] The three marks a friend can wear. */
export const MARKS: Record<Mark, { icon: string; name: string }> = {
  quick: { icon: '⚡', name: 'Quick' },
  together: { icon: '🤝', name: 'Together' },
  patient: { icon: '🐌', name: 'Patient' },
};

/** What each drop kind is, and the mark it gives. [PLACEHOLDER: the plain drop's mark; Together is the bee's temper, so this one may change] */
export const KINDS: Record<DropKind, { name: string; mark: Mark; words: string }> = {
  cool: { name: 'Cool shade dew', mark: 'patient', words: 'Big and slow and cool. They lean toward Patient.' },
  plain: { name: 'Morning dew', mark: 'together', words: 'Even and calm. They lean toward Together.' },
  bright: { name: 'Bright dew', mark: 'quick', words: 'Small and bright and quick. They lean toward Quick.' },
};

/** [PLACEHOLDER: Tap's mark comes from manner (answered this dawn = Quick, waited a dawn = Patient) once the dawn clock is built] */
export const TAP_RESULT = { name: 'Plain dew', mark: 'quick' as Mark, words: 'Answered right away. They lean toward Quick.' };

/** [PLACEHOLDER: names, icons and the plain words of what each mode gives] */
export const MODES: { id: Mode; icon: string; name: string; gives: string; hint: string }[] = [
  { id: 'tap', icon: '👆', name: 'Tap', gives: '⚡ Quick: plain dew, answered right away.', hint: 'Tap them to give dew.' },
  {
    id: 'catch', icon: '🪣', name: 'Catch',
    gives: '🐌 Patient from a big slow drop or ⚡ Quick from a small bright one.',
    hint: 'Slide the can under a drop. The first one you catch is the dew they get.',
  },
  {
    id: 'pick', icon: '💧', name: 'Pick',
    gives: 'You choose: 🐌 Patient or 🤝 Together or ⚡ Quick. A fast bright drop may bring a find.',
    hint: 'Tap the drop you want to give.',
  },
];

export const modeLetter = (m: Mode) => (m === 'tap' ? 'T' : m === 'catch' ? 'C' : 'P');

/** The tag shown under a hanging drop in Pick: its mark's icon and name. */
export const dropTag = (kind: DropKind) => MARKS[KINDS[kind].mark];

/** The result card's content for a finished visit. */
export function resultFor(mode: Mode, kind: DropKind | null) {
  if (mode === 'tap' || !kind) return { ...TAP_RESULT, mark: MARKS[TAP_RESULT.mark] };
  const k = KINDS[kind];
  return { name: k.name, words: k.words, mark: MARKS[k.mark] };
}
