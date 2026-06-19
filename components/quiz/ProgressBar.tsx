interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="mt-8">
      <div className="mb-2 flex justify-between text-sm text-gray-500">
        <span>Progress</span>

        <span>{Math.round(progress)}%</span>
      </div>

      <div className="h-3 rounded-full bg-[#111111]">
        <div
          className="h-3 rounded-full bg-[#38BDF8] transition-all duration-500"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
