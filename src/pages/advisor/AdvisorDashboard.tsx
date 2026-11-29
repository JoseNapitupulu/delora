import {motion} from 'motion/react';
import {ArrowRight, CalendarDays, ClipboardCheck} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {DeloraMosaicOrnament} from '../../components/ui/DeloraMosaic';
import {CategoryLabel, VerificationStageLabel} from '../../components/ui/StatusText';

const TODAY_LABEL = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date());

export function AdvisorDashboard() {
  const {activities, evidences, setActiveMenu} = useDelora();

  const myActivities = activities.filter((a) => a.pembimbingId === 'pmb-1');
  const pendingReview = evidences.filter(
    (e) => e.stage === 'Menunggu Persetujuan Pembimbing'
  );
  const reviewedCount = evidences.filter(
    (e) =>
      e.stage === 'Menunggu Verifikasi Kemahasiswaan' ||
      e.stage === 'Terverifikasi' ||
      e.stage === 'Ditolak Pembimbing'
  ).length;

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* Hero Banner with Geometric Mosaic Ornament */}
      <motion.section
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="delora-contour relative overflow-hidden rounded-[28px] bg-[#17324D] p-5 text-white shadow-[0_18px_42px_-14px_rgba(23,50,77,0.4)] sm:p-8"
      >
        <DeloraMosaicOrnament className="absolute top-0 right-0 h-44 w-44 opacity-90 sm:h-52 sm:w-52" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#7CC4FA]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-[#2DD4BF]" />
                <span>{TODAY_LABEL}</span>
              </span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-white/75">Pembimbing Kegiatan</span>
            </div>
            <h1 className="mt-1.5 text-[24px] font-semibold tracking-tight text-white sm:text-[28px]">
              Halo, Ibu Ruth Tambunan
            </h1>
            <div className="mt-4">
              <motion.button
                type="button"
                whileTap={{scale: 0.96}}
                onClick={() => setActiveMenu('review-bukti')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-[#17324D] shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                <ClipboardCheck className="h-4 w-4 text-[#2563A6]" />
                <span>Review Bukti ({pendingReview.length})</span>
              </motion.button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            <div className="rounded-2xl bg-white/10 px-3.5 py-3 backdrop-blur-xs sm:px-4 sm:py-3.5">
              <div className="text-[11px] font-medium text-white/75">Antrean</div>
              <div className="mt-1 font-display text-[22px] font-semibold text-white tabular-nums sm:text-[24px]">
                {pendingReview.length}
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 px-3.5 py-3 backdrop-blur-xs sm:px-4 sm:py-3.5">
              <div className="text-[11px] font-medium text-white/75">Kegiatan</div>
              <div className="mt-1 font-display text-[22px] font-semibold text-white tabular-nums sm:text-[24px]">
                {myActivities.length}
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 px-3.5 py-3 backdrop-blur-xs sm:px-4 sm:py-3.5">
              <div className="text-[11px] font-medium text-white/75">Ditinjau</div>
              <div className="mt-1 font-display text-[22px] font-semibold text-[#2DD4BF] tabular-nums sm:text-[24px]">
                {reviewedCount}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Antrean Review */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[18px] font-semibold text-[#17324D]">Antrean Review Bukti</h2>
          <button
            type="button"
            onClick={() => setActiveMenu('review-bukti')}
            className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2563A6] hover:underline"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {pendingReview.length === 0 ? (
          <div className="delora-panel p-10 text-center text-[13px] text-[#667085]">
            Seluruh bukti kegiatan telah ditinjau.
          </div>
        ) : (
          <div className="space-y-2.5">
            {pendingReview.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.05 * idx, duration: 0.25}}
                className="delora-row-card flex flex-col justify-between gap-3.5 p-4 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-4">
                  <img
                    src={ev.fotoUrl}
                    alt={ev.judulKegiatan}
                    referrerPolicy="no-referrer"
                    className="h-14 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CategoryLabel kategori={ev.kategori} />
                      <span className="truncate text-[13px] font-medium text-[#1D2939]">
                        {ev.mahasiswaNama} · {ev.mahasiswaNim}
                      </span>
                    </div>
                    <h3 className="mt-1 truncate text-[15px] font-semibold text-[#17324D]">
                      {ev.judulKegiatan}
                    </h3>
                    <p className="text-[12px] text-[#667085] tabular-nums">
                      {ev.tanggalPelaksanaan} · {ev.jumlahJam} jam
                    </p>
                  </div>
                </div>

                <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2.5 border-t border-[#F1F5F9] pt-3 sm:w-auto sm:shrink-0 sm:flex-nowrap sm:justify-end sm:gap-3 sm:border-t-0 sm:pt-0">
                  <div className="min-w-0 max-w-full">
                    <VerificationStageLabel stage={ev.stage} />
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{scale: 0.95}}
                    onClick={() => setActiveMenu('review-bukti')}
                    className="ml-auto inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#2563A6] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#1E528B] whitespace-nowrap sm:ml-0 sm:min-h-[40px] sm:px-4 sm:py-1.5"
                  >
                    Tinjau
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
