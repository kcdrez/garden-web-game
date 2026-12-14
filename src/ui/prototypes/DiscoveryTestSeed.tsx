import { colourName } from '../../game/colourNames';
import { BEE_MS, claimFor, claimLine, firstWords, glowLine, stagesReached, type Plant, type Seed } from './discoveryTestRules';
import { DiscoveryTestArt } from './DiscoveryTestArt';

type Props = { seed: Seed; child: Plant; a: Plant; b: Plant; now: number; onSkip(): void; onDismiss(): void };

/** One seed: the bee, then the colour, shape and voice stages as they arrive. Placeholder look. */
export function DiscoveryTestSeed({ seed, child, a, b, now, onSkip, onDismiss }: Props) {
  const reached = stagesReached(seed, now);
  const stage = reached[reached.length - 1];
  const claim = claimFor(child, a, b);
  return (
    <section className="dc-seed" data-seed={seed.id}>
      <p className="dc-from">{a.name} × {b.name}</p>
      {!stage && <p className="dc-wait">{now < seed.startedAt + BEE_MS ? <span className="dc-bee">🐝</span> : null} 🌰 A seed is growing...</p>}
      {stage && <DiscoveryTestArt colour={child.colour} leaf={child.leaf} petal={child.petal} glow={child.glow && stage === 'voice'} show={stage === 'colour' ? 'colour' : 'shape'} />}
      {reached.includes('colour') && <p className="dc-line">Its colour is {colourName(child.colour).toLowerCase()}.</p>}
      {reached.includes('shape') && <p className="dc-line">{claim.parent.name}: "{claimLine(child, claim)}"</p>}
      {reached.includes('voice') && <p className="dc-line"><strong>{child.name}</strong>: "{firstWords(child)}"</p>}
      {reached.includes('voice') && child.glow && <p className="dc-line">✨ {glowLine(child, a, b)}</p>}
      <div className="dc-seed-actions">
        {!reached.includes('voice') && <button data-action="dc-skip" onClick={onSkip}>Skip ▸</button>}
        {reached.includes('voice') && <button data-action="dc-dismiss" onClick={onDismiss}>Put on the shelf ✓</button>}
      </div>
    </section>
  );
}
