import type { GameState } from '../../game/state';
import { MotherFace } from '../mothers/MotherFace';
import { parentNames, parentsText } from './labels';

/** A seedling's parents: both faces and `Pip × Moss`. */
export function ParentsLine({ s, parents }: { s: GameState; parents: [number, number] }) {
  const [a, b] = parents.map((i) => s.mothers![i]);
  return (
    <p className="parents-line" data-role="parents">
      <span aria-hidden="true"><MotherFace m={a} /><MotherFace m={b} /></span>
      {parentsText(...parentNames(s, parents))}
    </p>
  );
}
