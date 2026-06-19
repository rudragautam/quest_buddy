interface QuestionCardProps {
  title: string;
}

export default function QuestionCard({ title }: QuestionCardProps) {
  return (
    <div className="mt-10 rounded-3xl border border-white/10 bg-[#111111] p-6">
      <div className="text-sm text-[#38BDF8]">Wise Fox Challenge</div>

      <h2 className="mt-3 text-3xl font-bold">{title}</h2>
    </div>
  );
}
