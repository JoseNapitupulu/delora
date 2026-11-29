import {motion} from 'motion/react';
import {ArrowRight, CalendarDays, ShieldCheck} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {DeloraMosaicOrnament} from '../../components/ui/DeloraMosaic';
import {CategoryLabel, VerificationStageLabel} from '../../components/ui/StatusText';

const TODAY_LABEL = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date());

export function AdminDashboard() {
  const {students, activities, evidences, setActiveMenu} = useDelora();

  const pendingFinal = evidences.filter(
    (e) => e.stage === 'Menunggu Verifikasi Kemahasiswaan'
  );
  const unfinishedStudents = students.filter(
    (s) => s.sanksosSelesai < s.sanksosTarget || s.jamkarSelesai < s.jamkarTarget
  );
  const activeActivities = activities.filter(
    (a) => a.status === 'Tersedia' || a.status === 'Penuh'
  );
  const totalVerifiedHours = students.reduce(
    (acc, s) => acc + s.sanksosSelesai + s.jamkarSelesai,
    0
  );

  const prodiStats = Array.from(new Set(students.map((s) => s.prodi))).map((prodi) => {
    const group = students.filter((s) => s.prodi === prodi);
    const sanksosDone = group.reduce((a, s) => a + s.sanksosSelesai, 0);
    const sanksosTarget = group.reduce((a, s) => a + s.sanksosTarget, 0);
    const jamkarDone = group.reduce((a, s) => a + s.jamkarSelesai, 0);
    const jamkarTarget = group.reduce((a, s) => a + s.jamkarTarget, 0);
    return {
      prodi,
      sanksosPct: sanksosTarget ? Math.round((sanksosDone / sanksosTarget) * 100) : 100,
      jamkarPct: jamkarTarget ? Math.round((jamkarDone / jamkarTarget) * 100) : 100,
    };
  });

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* Signature Asymmetric Navy Highlight with Geometric Mosaic + Soft Metric Tiles */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <motion.section
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="delora-contour relative flex flex-col justify-between overflow-hidden rounded-[26px] bg-[#17324D] p-6 text-white shadow-[0_18px_42px_-14px_rgba(23,50,77,0.4)] lg:col-span-5"
        >
          <DeloraMosaicOrnament className="absolute top-0 right-0 h-40 w-40 opacity-85" />

          <div className="relative z-10">
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#7CC4FA]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-[#2DD4BF]" />
                <span>{TODAY_LABEL}</span>
              </span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-white/75">Kemahasiswaan</span>
            </div>
            <h1 className="mt-1.5 text-[24px] font-semibold tracking-tight text-white">
              Ringkasan Kemahasiswaan
            </h1>
          </div>
          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{scale: 0.96}}
              onClick={() => setActiveMenu('verifikasi')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#17324D] hover:bg-[#EAF2FA] whitespace-nowrap"
            >
              <ShieldCheck className="h-4 w-4 text-[#2563A6]" />
              <span>Verifikasi ({pendingFinal.length})</span>
            </motion.button>
            <motion.button
              type="button"
              whileTap={{scale: 0.96}}
              onClick={() => setActiveMenu('kelola-kegiatan')}
              className="min-h-[42px] rounded-full bg-white/14 px-4 py-2 text-[13px] font-medium text-white hover:bg-white/22 whitespace-nowrap"
            >
              Kelola Kegiatan
            </motion.button>
          </div>
        </motion.section>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7 lg:grid-cols-2">
          {[
            {label: 'Antrean Verifikasi', value: pendingFinal.length, color: 'text-[#17324D]'},
            {
              label: 'Belum Tuntas',
              value: unfinishedStudents.length,
              suffix: `/ ${students.length}`,
              color: 'text-[#C58A28]',
            },
            {label: 'Kegiatan Aktif', value: activeActivities.length, color: 'text-[#17324D]'},
            {
              label: 'Jam Terverifikasi',
              value: totalVerifiedHours,
              suffix: 'j',
              color: 'text-[#168C8C]',
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.05 * (idx + 1), duration: 0.25}}
              className="delora-panel p-4 sm:p-5"
            >
              <div className="text-[12px] font-medium text-[#667085]">{stat.label}</div>
              <div className={`mt-1.5 font-display text-[26px] font-semibold tabular-nums sm:text-[28px] ${stat.color}`}>
                {stat.value}
                {stat.suffix && (
                  <span className="ml-1 text-[13px] font-normal text-[#667085]">{stat.suffix}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Antrean & Grafik Prodi */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
        <section className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[18px] font-semibold text-[#17324D]">
              Verifikasi Menunggu Tindakan
            </h2>
            <button
              type="button"
              onClick={() => setActiveMenu('verifikasi')}
              className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2563A6] hover:underline"
            >
              <span>Semua</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {pendingFinal.length === 0 ? (
            <div className="delora-panel p-10 text-center text-[13px] text-[#667085]">
              Tidak ada pengajuan menunggu verifikasi.
            </div>
          ) : (
            <div className="space-y-2.5">
              {pendingFinal.map((ev, idx) => (
                <motion.div
                  key={ev.id}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.05 * idx, duration: 0.25}}
                  className="delora-row-card flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CategoryLabel kategori={ev.kategori} />
                      <span className="truncate text-[13px] font-semibold text-[#1D2939]">
                        {ev.mahasiswaNama} · {ev.mahasiswaNim}
                      </span>
                    </div>
                    <div className="mt-1 truncate text-[14px] font-medium text-[#17324D]">
                      {ev.judulKegiatan}
                    </div>
                  </div>
                  <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2.5 border-t border-[#F1F5F9] pt-3 sm:w-auto sm:shrink-0 sm:flex-nowrap sm:justify-end sm:border-t-0 sm:pt-0">
                    <div className="min-w-0 max-w-full">
                      <VerificationStageLabel stage={ev.stage} />
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{scale: 0.95}}
                      onClick={() => setActiveMenu('verifikasi')}
                      className="ml-auto inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#2563A6] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#1E528B] whitespace-nowrap sm:ml-0 sm:min-h-[40px] sm:px-4 sm:py-1.5"
                    >
                      Periksa
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        <section className="delora-panel p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-semibold text-[#17324D]">Ketuntasan per Prodi</h2>
            <div className="flex items-center gap-3 text-[11px] text-[#667085]">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#2563A6]" />
                Sanksos
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#168C8C]" />
                Jamkar
              </span>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {prodiStats.map((item) => (
              <div key={item.prodi} className="space-y-1.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium text-[#1D2939]">{item.prodi}</span>
                  <span className="font-mono text-[#667085] tabular-nums">
                    {item.sanksosPct}% / {item.jamkarPct}%
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EAF2FA]">
                    <motion.div
                      initial={{scaleX: 0}}
                      animate={{scaleX: item.sanksosPct / 100}}
                      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
                      className="h-full w-full origin-left rounded-full bg-[#2563A6]"
                    />
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8F6F6]">
                    <motion.div
                      initial={{scaleX: 0}}
                      animate={{scaleX: item.jamkarPct / 100}}
                      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
                      className="h-full w-full origin-left rounded-full bg-[#168C8C]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Mahasiswa Belum Tuntas */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[18px] font-semibold text-[#17324D]">Kewajiban Belum Selesai</h2>
          <button
            type="button"
            onClick={() => setActiveMenu('data-mahasiswa')}
            className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2563A6] hover:underline"
          >
            <span>Semua Data</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {unfinishedStudents.slice(0, 5).map((st) => {
            const sisa =
              Math.max(0, st.sanksosTarget - st.sanksosSelesai) +
              Math.max(0, st.jamkarTarget - st.jamkarSelesai);
            return (
              <div
                key={st.id}
                className="delora-row-card flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-[#1D2939]">{st.nama}</div>
                  <div className="text-[12px] text-[#667085]">
                    <span className="font-mono">{st.nim}</span> · {st.prodi}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] tabular-nums sm:gap-6 sm:text-[13px]">
                  <span className="text-[#17324D]">
                    Sanksos {st.sanksosSelesai}/{st.sanksosTarget}j
                  </span>
                  <span className="text-[#168C8C]">
                    Jamkar {st.jamkarSelesai}/{st.jamkarTarget}j
                  </span>
                  <span className="rounded-full bg-[#FEF6E7] px-3 py-1 text-[12px] font-semibold text-[#C58A28]">
                    Sisa {sisa}j
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
