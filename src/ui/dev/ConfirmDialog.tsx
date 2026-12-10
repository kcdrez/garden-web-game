import * as AlertDialog from '@radix-ui/react-alert-dialog';

type ConfirmDialogProps = {
  /** The button that opens it, and its `data-action` (the dialog's buttons add `-cancel` / `-confirm`). */
  label: string;
  action: string;
  title: string;
  text: string;
  confirm: string;
  onConfirm(): void;
  /** The opening button looks dangerous too (Reset). */
  danger?: boolean;
};

/** A dev confirm before erasing the save (irreversible and costly): an AlertDialog per the style guide. */
export const ConfirmDialog = ({ label, action, title, text, confirm, onConfirm, danger = false }: ConfirmDialogProps) => (
  <AlertDialog.Root>
    <AlertDialog.Trigger asChild>
      <button data-action={action} className={danger ? 'danger' : undefined}>{label}</button>
    </AlertDialog.Trigger>
    <AlertDialog.Portal>
      <AlertDialog.Overlay className="scrim" />
      <AlertDialog.Content className="dialog">
        <AlertDialog.Title className="dialog-title">{title}</AlertDialog.Title>
        <AlertDialog.Description className="dialog-text">{text}</AlertDialog.Description>
        <div className="dialog-buttons">
          <AlertDialog.Cancel asChild><button data-action={`${action}-cancel`}>Cancel</button></AlertDialog.Cancel>
          <AlertDialog.Action asChild>
            <button className="danger" data-action={`${action}-confirm`} onClick={onConfirm}>{confirm}</button>
          </AlertDialog.Action>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);
