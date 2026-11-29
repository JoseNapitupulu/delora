import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {AlertTriangle, CheckCircle2, X} from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: 'primary' | 'success' | 'danger';
  requireReason?: boolean;
  reasonLabel?: string;
  reasonPlaceholder?: string;
  onConfirm: (reason?: string) => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Batal',
  variant = 'primary',
  requireReason = false,
  reasonLabel = 'Alasan penolakan',
  reasonPlaceholder = 'Tuliskan alasan yang jelas untuk mahasiswa...',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const handleConfirm = () => {
    if (requireReason && !reason.trim()) {
      setError('Alasan penolakan wajib diisi agar mahasiswa dapat melakukan perbaikan.');
      return;
    }
    const cleanReason = reason.trim();
    setReason('');
    setError('');
    onConfirm(cleanReason || undefined);
  };

  const handleClose = () => {
    setReason('');
    setError('');
    onCancel();
  };

  const confirmStyles =
    variant === 'danger'
      ? 'bg-[#C44747] hover:bg-[#AE3B3B] text-white'
      : variant === 'success'
        ? 'bg-[#27865B] hover:bg-[#1F6E4A] text-white'
        : 'bg-[#2563A6] hover:bg-[#1E528B] text-white';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#17324D]/45 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
          onClick={handleClose}
        >
          <motion.div
            initial={{y: 44, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: 44, opacity: 0}}
            transition={{type: 'spring', stiffness: 380, damping: 32}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-[28px] bg-white p-6 pb-8 shadow-[0_24px_60px_-15px_rgba(23,50,77,0.28)] sm:rounded-[24px] sm:pb-6"
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#E2E8F0] sm:hidden" />
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                    variant === 'danger'
                      ? 'bg-[#FDF2F2] text-[#C44747]'
                      : variant === 'success'
                        ? 'bg-[#EEF7F2] text-[#27865B]'
                        : 'bg-[#EAF2FA] text-[#2563A6]'
                  }`}
                >
                  {variant === 'danger' ? (
                    <AlertTriangle className="h-5 w-5" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <h3 id="confirm-dialog-title" className="text-[17px] font-semibold text-[#17324D]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#667085]">{description}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup dialog"
                className="rounded-full p-2 text-[#667085] transition-colors hover:bg-[#F5F8FC] hover:text-[#1D2939]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {requireReason && (
              <div className="mt-4">
                <label className="block text-[13px] font-medium text-[#1D2939]">
                  {reasonLabel} <span className="text-[#C44747]">*</span>
                </label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={reasonPlaceholder}
                  className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[14px] text-[#1D2939] placeholder-[#667085]/70 transition-colors focus:border-[#2563A6]/30 focus:bg-white focus:ring-2 focus:ring-[#EAF2FA] focus:outline-none"
                />
                {error && <p className="mt-1 text-[12px] text-[#C44747]">{error}</p>}
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[44px] rounded-full bg-[#F5F8FC] px-4 py-2 text-[13px] font-medium text-[#1D2939] transition-colors hover:bg-[#EAF2FA] whitespace-nowrap"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className={`min-h-[44px] flex-1 rounded-full px-5 py-2 text-[13px] font-semibold transition-colors sm:flex-none whitespace-nowrap ${confirmStyles}`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
