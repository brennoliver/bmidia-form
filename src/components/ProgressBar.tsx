"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  sectionTitle: string;
}

export function ProgressBar({ current, total, sectionTitle }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a] border-b border-[#1e1e1e]">
      <div className="max-w-2xl mx-auto px-6 py-3 flex items-center gap-4">
        <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
          {current} / {total}
        </span>
        <div className="flex-1 h-1 bg-[#1e1e1e] rounded-full overflow-hidden">
          <div
            className="h-full bg-red-600 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs text-gray-500 font-medium whitespace-nowrap hidden sm:block">
          {pct}%
        </span>
      </div>
      <div className="max-w-2xl mx-auto px-6 pb-2">
        <p className="text-xs text-gray-600 truncate">{sectionTitle}</p>
      </div>
    </div>
  );
}
