/** The quiet day-end card: one line, one button. */
export function JuggleTendEnd({ result, onNext }: { result: string; onNext(): void }) {
  return (
    <div className="jt-end" role="status">
      <p>{result}</p>
      <button data-action="juggle-next-day" onClick={onNext} autoFocus>Next morning</button>
    </div>
  );
}
