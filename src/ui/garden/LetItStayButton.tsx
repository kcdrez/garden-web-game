import { NewMark } from '../common/NewMark';

/** 💛 Let it stay (rose): keep this ready plant as a friend (next: name them); `fresh`: marked "New". */
export const LetItStayButton = ({ index, fresh, onStay }: { index: number; fresh: boolean; onStay(): void }) => (
  <button className="primary friend wide icon-row" data-action="let-it-stay" data-plot={index} onClick={onStay}>
    {fresh && <NewMark />}
    <span aria-hidden="true">💛</span>
    <span>Let it stay<small>Keep her as a friend: a name and gifts</small></span>
  </button>
);
