interface StepperProps {
  value: number;
  onDec: () => void;
  onInc: () => void;
  onSet: (v: string) => void;
}

export function Stepper({ value, onDec, onInc, onSet }: StepperProps) {
  return (
    <div className="sk-stepper">
      <button type="button" onClick={onDec}>−</button>
      <input
        type="number"
        min="0"
        value={value || ""}
        placeholder="0"
        onChange={(e) => onSet(e.target.value)}
      />
      <button type="button" onClick={onInc}>+</button>
    </div>
  );
}
