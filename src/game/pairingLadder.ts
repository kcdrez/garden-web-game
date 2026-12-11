// A pairing ladder (cute-first §5, the Meadow start): pairings that start fast and grow, one step per pairing
// started, the last step repeating. Pure: how many pairings came before comes in as an argument.

/** How long each pairing takes, in order (ms); the last step repeats. */
export type PairingLadder = readonly number[];

/** The time of the pairing after `done` earlier ones: the ladder's step `done`, or its last step past the end. */
export const ladderStep = (ladder: PairingLadder, done: number): number => ladder[Math.min(done, ladder.length - 1)];
