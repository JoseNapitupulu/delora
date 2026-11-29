import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {AlertTriangle, ArrowRightLeft, CalendarClock, Check, Plus} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {DeloraMosaicOrnament} from '../../components/ui/DeloraMosaic';
import {ScheduleBlock} from '../../types/delora';

const DAYS: ScheduleBlock['hari'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const DAY_SHORT: Record<ScheduleBlock['hari'], string> = {
  Senin: 'Sen',
  Selasa: 'Sel',
  Rabu: 'Rab',
  Kamis: 'Kam',
  Jumat: 'Jum',
  Sabtu: 'Sab',
};
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

export function StudentSchedule() {
  const {scheduleBlocks, resolveScheduleConflict, toggleFreeSlot, pushToast} = useDelora();
  const [editFreeMode, setEditFreeMode] = useState(false);
  const [mobileDay, setMobileDay] = useState<ScheduleBlock['hari']>('Rabu');

  const classBlocks = scheduleBlocks.filter((b) => b.tipe === 'kuliah');
  const activityBlocks = scheduleBlocks.filter((b) => b.tipe === 'kegiatan');
  const freeBlocks = scheduleBlocks.filter((b) => b.tipe === 'luang');

  const isConflictingActivity = (act: ScheduleBlock) =>
    classBlocks.some(
      (cls) =>
        cls.hari === act.hari &&
        act.jamMulai < cls.jamMulai + cls.durasi &&
        cls.jamMulai < act.jamMulai + act.durasi
    );

  const conflictingBlocks = activityBlocks.filter(isConflictingActivity);

  const handleToggleEditFree = () => {
    if (editFreeMode) {
      pushToast({
        tipe: 'berhasil',
        judul: 'Waktu luang diperbarui',
      });
    }
    setEditFreeMode((prev) => !prev);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
          Jadwal Mingguan
        </h1>

        <button
          type="button"
          onClick={handleToggleEditFree}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2 text-[13px] font-semibold transition-all sm:w-auto whitespace-nowrap ${
            editFreeMode
              ? 'bg-[#27865B] text-white shadow-[0_8px_20px_-6px_rgba(39,134,91,0.45)] hover:bg-[#1F6E4A]'
              : 'bg-white text-[#17324D] shadow-[0_4px_18px_-6px_rgba(23,50,77,0.12)] hover:bg-[#EAF2FA]'
          }`}
        >
          {editFreeMode ? (
            <>
              <Check className="h-4 w-4" />
              <span>Simpan Waktu Luang</span>
            </>
          ) : (
            <>
              <CalendarClock className="h-4 w-4 text-[#2563A6]" />
              <span>Perbarui Waktu Luang</span>
            </>
          )}
        </button>
      </div>

      {editFreeMode && (
        <div className="rounded-2xl bg-[#EAF2FA] px-5 py-3.5 text-[13px] font-medium text-[#17324D]">
          Tap slot kosong untuk menambah atau menghapus waktu luang Anda.
        </div>
      )}

      {conflictingBlocks.map((conflict) => {
        const collidingClass = classBlocks.find(
          (cls) =>
            cls.hari === conflict.hari &&
            conflict.jamMulai < cls.jamMulai + cls.durasi &&
            cls.jamMulai < conflict.jamMulai + conflict.durasi
        );
        return (
          <div
            key={conflict.id}
            className="flex flex-col justify-between gap-3 rounded-2xl bg-[#FDF2F2] p-4 shadow-[0_4px_18px_-6px_rgba(196,71,71,0.14)] sm:px-5 lg:flex-row lg:items-center"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#C44747]/12 text-[#C44747]">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <p className="text-[13px] text-[#9F2D2D]">
                <strong>Bentrok:</strong> {conflict.judul} ({conflict.hari}, {conflict.jamMulai}:00)
                bertabrakan dengan {collidingClass?.judul}.
              </p>
            </div>

            {conflict.sesiAlternatif && (
              <button
                type="button"
                onClick={() => resolveScheduleConflict(conflict.id, conflict.sesiAlternatif!)}
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#2563A6] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1E528B] lg:w-auto"
              >
                <ArrowRightLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  Pindah ke {conflict.sesiAlternatif.hari},{' '}
                  {conflict.sesiAlternatif.jamMulai.split('–')[0]}
                </span>
              </button>
            )}
          </div>
        );
      })}

      {/* Legenda Ringkas */}
      <div className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-full bg-white px-5 py-2.5 text-[12px] font-medium text-[#667085] shadow-[0_4px_18px_-6px_rgba(23,50,77,0.06)]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2563A6]" />
          Kuliah
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#168C8C]" />
          Kegiatan
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#27865B]" />
          Waktu Kosong
        </span>
        <span className="inline-flex items-center gap-2 text-[#C44747]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C44747]" />
          Bentrok
        </span>
      </div>

      {/* Mobile Day-by-Day Readable Schedule View (< md) */}
      <section className="space-y-3 md:hidden">
        <div className="relative overflow-hidden rounded-[22px] bg-[#17324D] px-4 py-3.5 text-white shadow-[0_12px_28px_-10px_rgba(23,50,77,0.35)]">
          <DeloraMosaicOrnament className="absolute -top-2 -right-2 h-24 w-24 opacity-80" />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-medium text-white/75">Agenda Mingguan</div>
              <div className="text-[16px] font-semibold text-white">Hari {mobileDay}</div>
            </div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
              {classBlocks.filter((b) => b.hari === mobileDay).length} Kuliah ·{' '}
              {activityBlocks.filter((b) => b.hari === mobileDay).length} Kegiatan
            </span>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-1 rounded-full bg-white p-1.5 shadow-[0_4px_18px_-6px_rgba(23,50,77,0.08)]">
          {DAYS.map((day) => {
            const hasDayConflict = conflictingBlocks.some((c) => c.hari === day);
            const active = mobileDay === day;
            return (
              <motion.button
                key={day}
                type="button"
                whileTap={{scale: 0.94}}
                onClick={() => setMobileDay(day)}
                className={`relative min-h-[44px] rounded-full text-[12px] font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : hasDayConflict
                      ? 'bg-[#FDF2F2] text-[#C44747]'
                      : 'text-[#667085] hover:bg-[#F5F8FC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="schedule-mobile-day"
                    transition={{type: 'spring', stiffness: 420, damping: 32}}
                    className="absolute inset-0 rounded-full bg-[#17324D] shadow-xs"
                  />
                )}
                <span className="relative z-10">{DAY_SHORT[day]}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mobileDay}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -6}}
            transition={{duration: 0.18}}
            className="delora-panel overflow-hidden p-3"
          >
            <div className="space-y-1.5">
            {HOURS.map((hour) => {
              const classesHere = classBlocks.filter(
                (b) =>
                  b.hari === mobileDay && hour >= b.jamMulai && hour < b.jamMulai + b.durasi
              );
              const activitiesHere = activityBlocks.filter(
                (b) =>
                  b.hari === mobileDay && hour >= b.jamMulai && hour < b.jamMulai + b.durasi
              );
              const freeHere = freeBlocks.filter(
                (b) =>
                  b.hari === mobileDay && hour >= b.jamMulai && hour < b.jamMulai + b.durasi
              );
              const hasConflict = classesHere.length > 0 && activitiesHere.length > 0;
              const canEdit =
                editFreeMode && classesHere.length === 0 && activitiesHere.length === 0;

              return (
                <div
                  key={hour}
                  onClick={() => {
                    if (canEdit) toggleFreeSlot(mobileDay, hour);
                  }}
                  className={`flex min-h-[52px] items-stretch gap-2.5 rounded-2xl p-1 ${
                    canEdit ? 'cursor-pointer active:bg-[#EEF7F2]' : ''
                  }`}
                >
                  <div className="flex w-14 shrink-0 items-center justify-center rounded-xl bg-[#F5F8FC] font-mono text-[12px] text-[#667085] tabular-nums">
                    {String(hour).padStart(2, '0')}:00
                  </div>
                  <div className="flex flex-1 items-center">
                    {hasConflict ? (
                      <div className="w-full rounded-xl bg-[#FDF2F2] px-3 py-2 text-[12px]">
                        <div className="font-semibold text-[#C44747]">
                          Bentrok Jadwal Kuliah & Kegiatan
                        </div>
                        <div className="mt-0.5 text-[#1D2939]">
                          {classesHere[0].judul} vs {activitiesHere[0].judul}
                        </div>
                      </div>
                    ) : activitiesHere.length > 0 ? (
                      <div className="w-full rounded-xl bg-[#E6F5F5] px-3 py-2 text-[12px]">
                        <span className="font-semibold text-[#168C8C]">
                          {activitiesHere[0].kategori} ·{' '}
                        </span>
                        <span className="font-medium text-[#17324D]">
                          {activitiesHere[0].judul}
                        </span>
                      </div>
                    ) : classesHere.length > 0 ? (
                      <div className="w-full rounded-xl bg-[#EAF2FA] px-3 py-2 text-[12px]">
                        <div className="font-medium text-[#17324D]">{classesHere[0].judul}</div>
                        <div className="text-[11px] text-[#2563A6]">{classesHere[0].lokasi}</div>
                      </div>
                    ) : freeHere.length > 0 ? (
                      <div className="flex w-full items-center justify-between rounded-xl bg-[#EEF7F2] px-3 py-2 text-[12px] font-medium text-[#27865B]">
                        <span>Waktu Kosong Tersedia</span>
                        {editFreeMode && <span className="text-[11px]">Tap untuk hapus</span>}
                      </div>
                    ) : editFreeMode ? (
                      <div className="flex w-full items-center gap-1.5 rounded-xl bg-[#F5F8FC]/80 px-3 py-2 text-[12px] text-[#667085]">
                        <Plus className="h-3.5 w-3.5" />
                        <span>Tap tandai waktu kosong</span>
                      </div>
                    ) : (
                      <span className="px-2 text-[12px] text-[#CBD5E1]">—</span>
                    )}
                  </div>
                </div>
              );
            })}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Desktop Weekly Grid (>= md) */}
      <section className="delora-panel hidden overflow-hidden p-4 md:block">
        <div className="delora-scroll overflow-x-auto">
          <div className="min-w-[780px]">
            <div className="grid grid-cols-[72px_repeat(6,minmax(0,1fr))] gap-1.5 pb-2">
              <div className="px-3 py-2 text-[12px] font-semibold text-[#667085]">Jam</div>
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="rounded-xl bg-[#F5F8FC] px-3 py-2 text-center text-[13px] font-semibold text-[#17324D]"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              {HOURS.map((hour) => (
                <div
                  key={hour}
                  className="grid min-h-[56px] grid-cols-[72px_repeat(6,minmax(0,1fr))] gap-1.5"
                >
                  <div className="flex items-center justify-end px-3 font-mono text-[12px] text-[#667085] tabular-nums">
                    {String(hour).padStart(2, '0')}:00
                  </div>

                  {DAYS.map((day) => {
                    const classesHere = classBlocks.filter(
                      (b) => b.hari === day && hour >= b.jamMulai && hour < b.jamMulai + b.durasi
                    );
                    const activitiesHere = activityBlocks.filter(
                      (b) => b.hari === day && hour >= b.jamMulai && hour < b.jamMulai + b.durasi
                    );
                    const freeHere = freeBlocks.filter(
                      (b) => b.hari === day && hour >= b.jamMulai && hour < b.jamMulai + b.durasi
                    );

                    const hasConflict = classesHere.length > 0 && activitiesHere.length > 0;
                    const primaryClassStart = classesHere.find((b) => b.jamMulai === hour);
                    const primaryActStart = activitiesHere.find((b) => b.jamMulai === hour);

                    return (
                      <div
                        key={`${day}-${hour}`}
                        onClick={() => {
                          if (
                            editFreeMode &&
                            classesHere.length === 0 &&
                            activitiesHere.length === 0
                          ) {
                            toggleFreeSlot(day, hour);
                          }
                        }}
                        className={`rounded-xl bg-[#F5F8FC]/60 p-1 transition-colors ${
                          editFreeMode && classesHere.length === 0 && activitiesHere.length === 0
                            ? 'cursor-pointer hover:bg-[#EEF7F2]'
                            : ''
                        }`}
                      >
                        {hasConflict ? (
                          <div className="h-full rounded-lg bg-[#FDF2F2] p-1.5 text-[11px]">
                            <div className="flex items-center gap-1 font-semibold text-[#C44747]">
                              <AlertTriangle className="h-3 w-3 shrink-0" />
                              <span>Bentrok</span>
                            </div>
                            <div className="truncate font-medium text-[#1D2939]">
                              {classesHere[0].judul.replace('Kuliah: ', '')}
                            </div>
                          </div>
                        ) : primaryActStart ? (
                          <div className="h-full rounded-lg bg-[#E6F5F5] p-1.5 text-[11px]">
                            <div className="font-semibold text-[#168C8C]">
                              {primaryActStart.kategori}
                            </div>
                            <div className="line-clamp-2 font-medium text-[#17324D]">
                              {primaryActStart.judul}
                            </div>
                          </div>
                        ) : activitiesHere.length > 0 ? (
                          <div className="h-full rounded-lg bg-[#E6F5F5]/65 px-2 py-1 text-[10px] text-[#168C8C]">
                            Lanjutan
                          </div>
                        ) : primaryClassStart ? (
                          <div className="h-full rounded-lg bg-[#EAF2FA] p-1.5 text-[11px]">
                            <div className="line-clamp-2 font-medium text-[#17324D]">
                              {primaryClassStart.judul.replace('Kuliah: ', '')}
                            </div>
                            <div className="text-[10px] text-[#2563A6]">
                              {primaryClassStart.lokasi}
                            </div>
                          </div>
                        ) : classesHere.length > 0 ? (
                          <div className="h-full rounded-lg bg-[#EAF2FA]/65 px-2 py-1 text-[10px] text-[#2563A6]">
                            Lanjutan
                          </div>
                        ) : freeHere.length > 0 ? (
                          <div className="flex h-full items-center rounded-lg bg-[#EEF7F2] px-2.5 py-1 text-[11px] font-medium text-[#27865B]">
                            Waktu Kosong
                          </div>
                        ) : editFreeMode ? (
                          <div className="flex h-full items-center justify-center text-[#667085]/50">
                            <Plus className="h-3.5 w-3.5" />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
