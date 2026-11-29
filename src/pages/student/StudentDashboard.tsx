import {motion} from 'motion/react';
import {AlertTriangle, ArrowRight, CalendarDays, ChevronRight, MapPin} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {DeloraMosaicOrnament} from '../../components/ui/DeloraMosaic';
import {CategoryLabel, VerificationStageLabel} from '../../components/ui/StatusText';

const TODAY_LABEL = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date());

function RadialRing({
  value,
  max,
  color,
  trackColor,
  label,
}: {
  value: number;
  max: number;
  color: string;
  trackColor: string;
  label: string;
}) {
  const pct = Math.min(100, Math.round((value / Math.max(1, max)) * 100));
  const r = 30;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-4">
      <div className="relative flex h-[74px] w-[74px] shrink-0 items-center justify-center sm:h-[82px] sm:w-[82px]">
        <svg viewBox="0 0 76 76" className="h-full w-full -rotate-90">
          <circle
            cx="38"
            cy="38"
            r={r}
            fill="none"
            stroke={trackColor}
            strokeWidth="6.5"
          />
          <motion.circle
            cx="38"
            cy="38"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{strokeDashoffset: circ}}
            animate={{strokeDashoffset: offset}}
            transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
          />
        </svg>
        <span className="absolute font-mono text-[13px] font-semibold text-white tabular-nums sm:text-[14px]">
          {pct}%
        </span>
      </div>
      <div>
        <div className="text-[11px] font-medium text-white/75 sm:text-[12px]">{label}</div>
        <div className="mt-0.5 font-display text-[19px] font-semibold text-white tabular-nums sm:text-[22px]">
          {value}
          <span className="ml-1 text-[12px] font-normal text-white/65 sm:text-[13px]">
            / {max} jam
          </span>
        </div>
        <div className="mt-0.5 text-[11px] text-white/70 tabular-nums sm:text-[12px]">
          Sisa {Math.max(0, max - value)} jam
        </div>
      </div>
    </div>
  );
}

function MiniStepBar({stage}: {stage: string}) {
  const step =
    stage === 'Terverifikasi'
      ? 5
      : stage === 'Menunggu Verifikasi Kemahasiswaan' || stage === 'Ditolak Kemahasiswaan'
        ? 4
        : 3;
  const isRejected = stage.startsWith('Ditolak');

  return (
    <div className="flex items-center gap-1.5" aria-label={`Tahap ${step} dari 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-1.5 w-4 rounded-full sm:w-5 ${
            isRejected && n === step
              ? 'bg-[#C44747]'
              : n < step || (stage === 'Terverifikasi' && n <= 5)
                ? 'bg-[#27865B]'
                : n === step
                  ? 'bg-[#2563A6]'
                  : 'bg-[#E2E8F0]'
          }`}
        />
      ))}
      <span className="ml-1 font-mono text-[11px] font-medium text-[#667085] tabular-nums">
        {step}/5
      </span>
    </div>
  );
}

export function StudentDashboard() {
  const {
    currentStudent,
    activities,
    registeredActivityIds,
    assignments,
    evidences,
    scheduleBlocks,
    resolveScheduleConflict,
    setActiveMenu,
  } = useDelora();

  const upcomingRegistered = activities.filter((a) => registeredActivityIds.includes(a.id));
  const pendingAssignments = assignments.filter(
    (a) => a.mahasiswaId === currentStudent.id && a.status !== 'Selesai'
  );
  const waitingVerification = evidences.filter(
    (e) =>
      e.mahasiswaId === currentStudent.id &&
      (e.stage === 'Menunggu Persetujuan Pembimbing' ||
        e.stage === 'Menunggu Verifikasi Kemahasiswaan')
  );

  const activityBlocks = scheduleBlocks.filter((b) => b.tipe === 'kegiatan');
  const classBlocks = scheduleBlocks.filter((b) => b.tipe === 'kuliah');
  const conflicts = activityBlocks.filter((act) =>
    classBlocks.some(
      (cls) =>
        cls.hari === act.hari &&
        act.jamMulai < cls.jamMulai + cls.durasi &&
        cls.jamMulai < act.jamMulai + act.durasi
    )
  );

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* Signature Asymmetric Navy Hero Canvas + Geometric Mosaic Ornament + Radial Rings */}
      <motion.section
        initial={{opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        className="delora-contour relative overflow-hidden rounded-[28px] bg-[#17324D] p-5 text-white shadow-[0_18px_42px_-14px_rgba(23,50,77,0.4)] sm:p-8"
      >
        {/* Geometric Mosaic Corner Ornament */}
        <DeloraMosaicOrnament className="absolute top-0 right-0 h-44 w-44 opacity-90 sm:h-56 sm:w-56" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">
          <div className="space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#7CC4FA]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-[#2DD4BF]" />
                <span>{TODAY_LABEL}</span>
              </span>
              <span className="text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-white/75">
                {currentStudent.nim} · {currentStudent.prodi}
              </span>
            </div>
            <h1 className="text-[24px] font-semibold tracking-tight text-white sm:text-[30px]">
              Halo, {currentStudent.nama}
            </h1>
            <p className="text-[12px] text-white/75 tabular-nums">
              {upcomingRegistered.length} kegiatan terjadwal · {pendingAssignments.length} tugas
              aktif · {waitingVerification.length} menunggu verifikasi
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <motion.button
                type="button"
                whileTap={{scale: 0.96}}
                onClick={() => setActiveMenu('kegiatan')}
                className="min-h-[42px] rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#17324D] shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                Cari Kegiatan
              </motion.button>
              <motion.button
                type="button"
                whileTap={{scale: 0.96}}
                onClick={() => setActiveMenu('bukti')}
                className="min-h-[42px] rounded-full bg-white/14 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/22 whitespace-nowrap"
              >
                Kirim Bukti
              </motion.button>
            </div>
          </div>

          {/* Compact 2-Column Mobile & Desktop Radial Rings */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm sm:gap-8 sm:p-5">
            <RadialRing
              value={currentStudent.sanksosSelesai}
              max={currentStudent.sanksosTarget}
              color="#7CC4FA"
              trackColor="rgba(255,255,255,0.16)"
              label="Sanksos"
            />
            <RadialRing
              value={currentStudent.jamkarSelesai}
              max={currentStudent.jamkarTarget}
              color="#2DD4BF"
              trackColor="rgba(255,255,255,0.16)"
              label="Jamkar"
            />
          </div>
        </div>
      </motion.section>

      {/* Peringatan Bentrokan Jadwal */}
      {conflicts.length > 0 && (
        <motion.div
          initial={{opacity: 0, scale: 0.98}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.25}}
          className="flex flex-col justify-between gap-3 rounded-2xl bg-[#FDF2F2] px-4 py-4 shadow-[0_6px_20px_-8px_rgba(196,71,71,0.18)] sm:flex-row sm:items-center sm:px-5"
        >
          <div className="flex items-start gap-3 sm:items-center">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C44747]/12 text-[#C44747]">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <p className="text-[13px] font-medium text-[#9F2D2D]">
              <strong>Bentrok Jadwal:</strong> {conflicts[0].judul} ({conflicts[0].hari},{' '}
              {conflicts[0].jamMulai}:00 WIB) bertabrakan dengan jam kuliah.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
            {conflicts[0].sesiAlternatif && (
              <motion.button
                type="button"
                whileTap={{scale: 0.96}}
                onClick={() =>
                  resolveScheduleConflict(conflicts[0].id, conflicts[0].sesiAlternatif!)
                }
                className="min-h-[42px] flex-1 rounded-full bg-[#C44747] px-4 py-2 text-center text-[12px] font-semibold text-white hover:bg-[#AE3B3B] sm:flex-none whitespace-nowrap"
              >
                Pindah ke {conflicts[0].sesiAlternatif.hari},{' '}
                {conflicts[0].sesiAlternatif.jamMulai.split('–')[0]}
              </motion.button>
            )}
            <button
              type="button"
              onClick={() => setActiveMenu('jadwal')}
              className="min-h-[42px] rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#C44747] whitespace-nowrap"
            >
              Jadwal
            </button>
          </div>
        </motion.div>
      )}

      {/* Open Canvas Split: Jadwal Terdekat & Penugasan Aktif */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
        <section className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[18px] font-semibold text-[#17324D]">Jadwal Terdekat</h2>
            <button
              type="button"
              onClick={() => setActiveMenu('jadwal')}
              className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2563A6] hover:underline"
            >
              <span>Buka Kalender</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {upcomingRegistered.length === 0 ? (
            <div className="delora-panel p-8 text-center text-[13px] text-[#667085]">
              Belum ada kegiatan terdaftar.
            </div>
          ) : (
            <div className="space-y-2.5">
              {upcomingRegistered.map((act, idx) => {
                const isConflict = conflicts.some((c) => c.kegiatanId === act.id);
                return (
                  <motion.div
                    key={act.id}
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    transition={{delay: 0.05 * idx, duration: 0.25}}
                    onClick={() => setActiveMenu('jadwal')}
                    className="delora-row-card flex cursor-pointer items-center justify-between gap-3 p-4 sm:px-5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[12px]">
                        <span
                          className={`font-semibold ${
                            act.kategori === 'Sanksos' ? 'text-[#2563A6]' : 'text-[#168C8C]'
                          }`}
                        >
                          {act.kategori}
                        </span>
                        {isConflict && (
                          <span className="font-semibold text-[#C44747]">· Bentrok</span>
                        )}
                      </div>
                      <h3 className="mt-1 truncate text-[15px] font-semibold text-[#17324D]">
                        {act.nama}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#667085] tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5 text-[#2563A6]" />
                          {act.hari}, {act.jamMulai}–{act.jamSelesai}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#168C8C]" />
                          {act.lokasi}
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-xl bg-[#EAF2FA] px-3 py-1.5 font-mono text-[13px] font-semibold text-[#17324D] tabular-nums">
                        +{act.jumlahJam}j
                      </span>
                      <ChevronRight className="h-4 w-4 text-[#CBD5E1] sm:hidden" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        <section className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[18px] font-semibold text-[#17324D]">Penugasan Aktif</h2>
            <button
              type="button"
              onClick={() => setActiveMenu('penugasan')}
              className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2563A6] hover:underline"
            >
              <span>Semua</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {pendingAssignments.length === 0 ? (
            <div className="delora-panel p-8 text-center text-[13px] text-[#667085]">
              Tidak ada penugasan aktif.
            </div>
          ) : (
            <div className="space-y-2.5">
              {pendingAssignments.map((task, idx) => (
                <motion.div
                  key={task.id}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.05 * idx, duration: 0.25}}
                  onClick={() => setActiveMenu('penugasan')}
                  className="delora-row-card flex cursor-pointer items-center justify-between gap-3 p-4 sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span
                        className={`font-semibold ${
                          task.kategori === 'Sanksos' ? 'text-[#2563A6]' : 'text-[#168C8C]'
                        }`}
                      >
                        {task.kategori}
                      </span>
                      <span className="font-mono text-[#667085] tabular-nums">
                        {task.tenggat} · {task.jumlahJam}j
                      </span>
                    </div>
                    <h3 className="mt-1 truncate text-[14px] font-semibold text-[#17324D]">
                      {task.judul}
                    </h3>
                    <p className="mt-0.5 truncate text-[12px] text-[#667085]">
                      {task.lokasi} · {task.status}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#CBD5E1] sm:hidden" />
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Antrean Verifikasi */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[18px] font-semibold text-[#17324D]">Menunggu Verifikasi</h2>
          <button
            type="button"
            onClick={() => setActiveMenu('bukti')}
            className="inline-flex min-h-[36px] items-center gap-1 text-[13px] font-medium text-[#2563A6] hover:underline"
          >
            <span>Kelola Bukti</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {waitingVerification.length === 0 ? (
          <div className="delora-panel p-8 text-center text-[13px] text-[#667085]">
            Tidak ada bukti menunggu verifikasi.
          </div>
        ) : (
          <div className="space-y-2.5">
            {waitingVerification.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.05 * idx, duration: 0.25}}
                onClick={() => setActiveMenu('bukti')}
                className="delora-row-card flex cursor-pointer flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <CategoryLabel kategori={ev.kategori} />
                    <span className="text-[12px] text-[#667085] tabular-nums">
                      {ev.tanggalPelaksanaan} · {ev.jumlahJam} jam
                    </span>
                  </div>
                  <h3 className="mt-1.5 truncate text-[14px] font-semibold text-[#17324D]">
                    {ev.judulKegiatan}
                  </h3>
                </div>
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <MiniStepBar stage={ev.stage} />
                  <VerificationStageLabel stage={ev.stage} />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
