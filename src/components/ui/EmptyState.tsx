import React from 'react';
import {Inbox} from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <div className="delora-panel flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2FA] text-[#2563A6]">
        {icon ?? <Inbox className="h-5 w-5" />}
      </div>
      <h3 className="mt-3.5 text-[15px] font-semibold text-[#17324D]">{title}</h3>
      <p className="mt-1 max-w-md text-[13px] leading-relaxed text-[#667085]">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 min-h-[40px] rounded-full bg-[#2563A6] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E528B]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
