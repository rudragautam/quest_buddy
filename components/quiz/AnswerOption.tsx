interface AnswerOptionProps {
  text: string;
  onClick: () => void;
  disabled: boolean;
  className: string;
}

export default function AnswerOption({
  text,
  onClick,
  disabled,
  className,
}: AnswerOptionProps) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`h-16 w-full rounded-2xl border text-lg font-semibold transition ${className}`}
    >
      {text}
    </button>
  );
}
