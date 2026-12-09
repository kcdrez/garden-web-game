import * as AlertDialog from '@radix-ui/react-alert-dialog';

/** Reset game: the only confirm left (irreversible and costly), an AlertDialog per the style guide. */
export const ResetDialog = ({ onReset }: { onReset(): void }) => (
  <AlertDialog.Root>
    <AlertDialog.Trigger asChild>
      <button data-action="reset" className="danger">Reset game</button>
    </AlertDialog.Trigger>
    <AlertDialog.Portal>
      <AlertDialog.Overlay className="scrim" />
      <AlertDialog.Content className="dialog">
        <AlertDialog.Title className="dialog-title">Start a new garden?</AlertDialog.Title>
        <AlertDialog.Description className="dialog-text">This erases your save. It can't be undone.</AlertDialog.Description>
        <div className="dialog-buttons">
          <AlertDialog.Cancel asChild><button data-action="reset-cancel">Cancel</button></AlertDialog.Cancel>
          <AlertDialog.Action asChild><button className="danger" data-action="reset-confirm" onClick={onReset}>Erase and start over</button></AlertDialog.Action>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);
