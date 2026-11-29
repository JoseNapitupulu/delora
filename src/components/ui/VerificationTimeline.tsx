import {Check, Clock, XCircle} from 'lucide-react';
import {VerificationStage} from '../../types/delora';

const STEPS = [
  {id: 1, label: 'Kegiatan Selesai'},
  {id: 2, label: 'Bukti Dikirim'},
  {id: 3, label: 'Persetujuan Pembimbing'},
  {id: 4, label: 'Verifikasi Kemahasiswaan'},
  {id: 5, label: 'Progres Diperbarui'},
];

interface VerificationTimelineProps {
  stage: VerificationStage;
  compact?: boolean;
}

export function VerificationTimeline({stage, compact = false}: VerificationTimelineProps) {
  const isRejectedAdvisor = stage === 'Ditolak Pembimbing';
  const isRejectedAdmin = stage === 'Ditolak Kemahasiswaan';
  const isVerified = stage === 'Terverifikasi';

  const activeStep = (() => {
    switch (stage) {
      case 'Menunggu Persetujuan Pembimbing':
      case 'Ditolak Pembimbing':
        return 3;
      case 'Menunggu Verifikasi Kemahasiswaan':
      case 'Ditolak Kemahasiswaan':
        return 4;
      case 'Terverifikasi':
        return 5;
      default:
        return 2;
    }
  })();

  return (
    <div className="w-full">
      {/* Mobile Vertical Compact Timeline (zero horizontal scroll) */}
      <div className="space-y-2.5 sm:hidden">
        {STEPS.map((step, idx) => {
          const isCompleted = isVerified ? step.id <= 5 : step.id < activeStep;
          const isCurrent = !isVerified && step.id === activeStep;
          const isRejectedHere =
            (isRejectedAdvisor && step.id === 3) || (isRejectedAdmin && step.id === 4);

          return (
            <div key={step.id} className="relative flex items-center gap-3">
              {idx < STEPS.length - 1 && (
                <div
                  className={`absolute top-6 left-3 h-4 w-[2px] ${
                    isCompleted ? 'bg-[#27865B]' : 'bg-[#E2E8F0]'
                  }`}
                />
              )}
              <div
                className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                  isRejectedHere
                    ? 'border-[#C44747] bg-[#FDF2F2] text-[#C44747]'
                    : isCompleted
                      ? 'border-[#27865B] bg-[#27865B] text-white'
                      : isCurrent
                        ? 'border-[#2563A6] bg-[#EAF2FA] text-[#2563A6]'
                        : 'border-[#E2E8F0] bg-white text-[#667085]'
                }`}
              >
                {isRejectedHere ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : isCompleted ? (
                  <Check className="h-3 w-3" />
                ) : isCurrent ? (
                  <Clock className="h-3 w-3" />
                ) : (
                  <span className="tabular-nums">{step.id}</span>
                )}
              </div>
              <span
                className={`text-[12px] ${
                  isRejectedHere
                    ? 'font-semibold text-[#C44747]'
                    : isCurrent
                      ? 'font-semibold text-[#2563A6]'
                      : isCompleted
                        ? 'font-medium text-[#1D2939]'
                        : 'text-[#667085]'
                }`}
              >
                {isRejectedHere
                  ? isRejectedAdvisor
                    ? 'Ditolak Pembimbing'
                    : 'Ditolak Kemahasiswaan'
                  : step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Tablet & Desktop Horizontal Timeline */}
      <div className="hidden sm:block">
        <div className="flex items-start justify-between gap-1">
          {STEPS.map((step, idx) => {
            const isCompleted = isVerified ? step.id <= 5 : step.id < activeStep;
            const isCurrent = !isVerified && step.id === activeStep;
            const isRejectedHere =
              (isRejectedAdvisor && step.id === 3) || (isRejectedAdmin && step.id === 4);

            return (
              <div key={step.id} className="relative flex flex-1 flex-col items-center text-center">
                {idx < STEPS.length - 1 && (
                  <div
                    className={`absolute top-3.5 left-1/2 h-[2px] w-full ${
                      isCompleted ? 'bg-[#27865B]' : 'bg-[#E2E8F0]'
                    }`}
                  />
                )}
                <div
                  className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border text-[12px] font-semibold transition-colors ${
                    isRejectedHere
                      ? 'border-[#C44747] bg-[#FDF2F2] text-[#C44747]'
                      : isCompleted
                        ? 'border-[#27865B] bg-[#27865B] text-white'
                        : isCurrent
                          ? 'border-[#2563A6] bg-[#EAF2FA] text-[#2563A6]'
                          : 'border-[#E2E8F0] bg-white text-[#667085]'
                  }`}
                >
                  {isRejectedHere ? (
                    <XCircle className="h-4 w-4" />
                  ) : isCompleted ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : isCurrent ? (
                    <Clock className="h-3.5 w-3.5" />
                  ) : (
                    <span className="tabular-nums">{step.id}</span>
                  )}
                </div>
                <span
                  className={`mt-1.5 px-1 leading-tight ${
                    compact ? 'text-[11px]' : 'text-[12px]'
                  } ${
                    isRejectedHere
                      ? 'font-semibold text-[#C44747]'
                      : isCurrent
                        ? 'font-semibold text-[#2563A6]'
                        : isCompleted
                          ? 'font-medium text-[#1D2939]'
                          : 'text-[#667085]'
                  }`}
                >
                  {isRejectedHere
                    ? isRejectedAdvisor
                      ? 'Ditolak Pembimbing'
                      : 'Ditolak Kemahasiswaan'
                    : step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
