import { ConfirmDialog } from './ConfirmDialog';

/** Reset game: the only confirm left (irreversible and costly). */
export const ResetDialog = ({ onReset }: { onReset(): void }) => (
  <ConfirmDialog label="Reset game" action="reset" title="Start a new garden?" text="This erases your save. It can't be undone."
    confirm="Erase and start over" onConfirm={onReset} danger />
);
