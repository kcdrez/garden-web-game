import { ConfirmDialog } from './ConfirmDialog';
import { PRESETS, type Preset } from './presets';

type JumpProps = { onJump(preset: Preset): void };

/** Dev Jump to (D87): each preset replaces the save after a confirm, as Reset does. */
export function JumpRow({ onJump }: JumpProps) {
  return (
    <div className="dev-row">
      <span className="muted">Jump to</span>
      {PRESETS.map((preset) => <JumpButton key={preset.id} preset={preset} onJump={onJump} />)}
    </div>
  );
}

/** One preset's button and its confirm. [PLACEHOLDER: dev-only words, following Reset's] */
const JumpButton = ({ preset, onJump }: { preset: Preset } & JumpProps) => (
  <ConfirmDialog label={preset.label} action={`jump-${preset.id}`} title={`Jump to ${preset.label}?`}
    text="This erases your save. It can't be undone." confirm="Erase and jump" onConfirm={() => onJump(preset)} />
);
