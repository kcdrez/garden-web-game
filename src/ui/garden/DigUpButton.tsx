type DigUpButtonProps = {
  sub: string;
  onDigUp(): void;
  /** Test and tool hooks: `remove` with the plot, or `remove-herb` with the pot's corner. */
  action: 'remove' | 'remove-herb';
  plot?: number;
  corner?: number;
};

/** Dig the plant up (danger): frees the plot or the pot; the subline says what comes back. */
export const DigUpButton = ({ sub, onDigUp, action, plot, corner }: DigUpButtonProps) => (
  <button className="danger wide" data-action={action} data-plot={plot} data-corner={corner} onClick={onDigUp}>
    Dig up<small>{sub}</small>
  </button>
);
