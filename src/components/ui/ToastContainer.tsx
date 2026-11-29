import {AnimatePresence, motion} from 'motion/react';
import {AlertTriangle, CheckCircle2, Info, X, XCircle} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';

export function ToastContainer() {
  const {toasts, dismissToast} = useDelora();

  return (
    <div
      className="fixed right-4 bottom-20 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 lg:bottom-4"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const icon =
            toast.tipe === 'berhasil' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#27865B]" />
            ) : toast.tipe === 'peringatan' ? (
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#C58A28]" />
            ) : toast.tipe === 'kesalahan' ? (
              <XCircle className="h-4 w-4 shrink-0 text-[#C44747]" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-[#2563A6]" />
            );

          return (
            <motion.div
              key={toast.id}
              initial={{opacity: 0, y: 16, scale: 0.96}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 8, scale: 0.96}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_14px_34px_-10px_rgba(23,50,77,0.22)]"
            >
              <div className="mt-0.5">{icon}</div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-[#17324D]">{toast.judul}</p>
                {toast.pesan && (
                  <p className="mt-0.5 text-[12px] leading-snug text-[#667085]">{toast.pesan}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Tutup notifikasi"
                className="rounded-full p-1 text-[#667085] hover:bg-[#F5F8FC] hover:text-[#1D2939]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
