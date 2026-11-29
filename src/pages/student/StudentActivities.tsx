import {useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AlertTriangle,
  CalendarDays,
  Check,
  ChevronRight,
  MapPin,
  Search,
  User,
  X,
} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {CampusActivity, ObligationCategory} from '../../types/delora';
import {DeloraMosaicOrnament, DeloraMosaicStrip} from '../../components/ui/DeloraMosaic';
import {EmptyState} from '../../components/ui/EmptyState';

function parseDateParts(tanggal: string, hari: CampusActivity['hari']) {
  const parts = tanggal.trim().split(/\s+/);
  return {
    dayNum: parts[0] ?? '—',
    monthShort: parts[1] ?? '',
    dayShort: hari.slice(0, 3),
  };
}

export function StudentActivities() {
  const {
    activities,
    registeredActivityIds,
    scheduleBlocks,
    registerActivity,
    unregisterActivity,
  } = useDelora();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | ObligationCategory>('Semua');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Tersedia' | 'Terdaftar'>('Semua');
  const [selectedActivity, setSelectedActivity] = useState<CampusActivity | null>(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const checkScheduleConflict = (act: CampusActivity) => {
    const startH = parseInt(act.jamMulai.split(':')[0], 10);
    const endH = parseInt(act.jamSelesai.split(':')[0], 10);
    return scheduleBlocks.find(
      (b) =>
        b.tipe === 'kuliah' &&
        b.hari === act.hari &&
        startH < b.jamMulai + b.durasi &&
        b.jamMulai < endH
    );
  };

  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      const isReg = registeredActivityIds.includes(act.id);
      if (categoryFilter !== 'Semua' && act.kategori !== categoryFilter) return false;
      if (statusFilter === 'Tersedia' && (act.status !== 'Tersedia' || isReg)) return false;
      if (statusFilter === 'Terdaftar' && !isReg) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          act.nama.toLowerCase().includes(q) ||
          act.lokasi.toLowerCase().includes(q) ||
          act.pembimbingNama.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activities, registeredActivityIds, categoryFilter, statusFilter, search]);

  const spotlightActivities = useMemo(
    () =>
      activities
        .filter((a) => a.status === 'Tersedia' && !registeredActivityIds.includes(a.id))
        .slice(0, 2),
    [activities, registeredActivityIds]
  );

  const availableCount = activities.filter(
    (a) => a.status === 'Tersedia' && !registeredActivityIds.includes(a.id)
  ).length;
  const showSpotlight =
    spotlightActivities.length > 0 && !search.trim() && statusFilter !== 'Terdaftar';

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Compact Header + Live Tabular Summary */}
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-[22px] font-semibold tracking-tight text-[#17324D] sm:text-[26px]">
          Cari Kegiatan
        </h1>
        <p className="text-[12px] font-medium text-[#667085] tabular-nums">
          {registeredActivityIds.length} terdaftar · {availableCount} tersedia
        </p>
      </div>

      {/* Compact Horizontal Spotlight Deck (Swipeable on Mobile, 2-Up on Desktop) */}
      {showSpotlight && (
        <div className="space-y-2">
          <div
            ref={spotlightRef}
            data-no-page-swipe="true"
            onScroll={() => {
              const el = spotlightRef.current;
              if (!el) return;
              const maxScroll = el.scrollWidth - el.clientWidth;
              if (maxScroll <= 0) return;
              const ratio = el.scrollLeft / maxScroll;
              setSpotlightIndex(ratio > 0.45 ? 1 : 0);
            }}
            className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 delora-no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0"
          >
          {spotlightActivities.map((act, idx) => {
            const sisa = Math.max(0, act.kapasitasTotal - act.kapasitasTerisi);
            const fillRatio = Math.min(1, act.kapasitasTerisi / Math.max(1, act.kapasitasTotal));
            const conflict = checkScheduleConflict(act);
            const isDarkHero = idx === 0;

            return (
              <motion.article
                key={act.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.05 * idx, duration: 0.28}}
                whileTap={{scale: 0.985}}
                onClick={() => setSelectedActivity(act)}
                className={`relative w-[84%] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[22px] transition-shadow md:w-full ${
                  isDarkHero
                    ? 'delora-contour bg-[#17324D] p-4 text-white shadow-[0_14px_30px_-14px_rgba(23,50,77,0.45)] sm:p-5'
                    : 'bg-white text-[#17324D] shadow-[0_6px_22px_-8px_rgba(23,50,77,0.12)]'
                }`}
              >
                {isDarkHero ? (
                  <DeloraMosaicOrnament className="absolute -top-2 -right-2 h-28 w-28 opacity-85" />
                ) : (
                  <DeloraMosaicStrip />
                )}

                <div className={`relative z-10 ${isDarkHero ? '' : 'p-4 sm:p-5'}`}>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className={isDarkHero ? 'text-[#7CC4FA]' : 'text-[#168C8C]'}>
                      Rekomendasi · {act.kategori} · +{act.jumlahJam} jam
                    </span>
                    {conflict && (
                      <span
                        className={`inline-flex items-center gap-1 ${
                          isDarkHero ? 'text-[#FCA5A5]' : 'text-[#C44747]'
                        }`}
                      >
                        <AlertTriangle className="h-3 w-3" />
                        Bentrok
                      </span>
                    )}
                  </div>

                  <h2
                    className={`mt-1.5 line-clamp-1 text-[15px] font-semibold sm:text-[16px] ${
                      isDarkHero ? 'text-white' : 'text-[#17324D]'
                    }`}
                  >
                    {act.nama}
                  </h2>

                  <p
                    className={`mt-1 truncate text-[12px] tabular-nums ${
                      isDarkHero ? 'text-white/75' : 'text-[#667085]'
                    }`}
                  >
                    {act.hari}, {act.jamMulai}–{act.jamSelesai} · {act.lokasi}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[11px] tabular-nums ${
                          isDarkHero ? 'text-white/75' : 'text-[#667085]'
                        }`}
                      >
                        Sisa {sisa} dari {act.kapasitasTotal} kursi
                      </div>
                      <div
                        className={`mt-1 h-1.5 w-full max-w-[140px] overflow-hidden rounded-full ${
                          isDarkHero ? 'bg-white/15' : 'bg-[#EAF2FA]'
                        }`}
                      >
                        <motion.div
                          initial={{scaleX: 0}}
                          animate={{scaleX: fillRatio}}
                          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
                          className={`h-full w-full origin-left rounded-full ${
                            isDarkHero ? 'bg-[#2DD4BF]' : 'bg-[#168C8C]'
                          }`}
                        />
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{scale: 0.93}}
                      onClick={(e) => {
                        e.stopPropagation();
                        registerActivity(act.id);
                      }}
                      className={`min-h-[38px] shrink-0 rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors whitespace-nowrap ${
                        isDarkHero
                          ? 'bg-white text-[#17324D] hover:bg-[#EAF2FA]'
                          : 'bg-[#2563A6] text-white hover:bg-[#1E528B]'
                      }`}
                    >
                      Daftar
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
          </div>

          {spotlightActivities.length > 1 && (
            <div className="flex items-center justify-center gap-1.5 md:hidden">
              {spotlightActivities.map((act, idx) => (
                <button
                  key={act.id}
                  type="button"
                  aria-label={`Sorotan ${idx + 1}`}
                  onClick={() => {
                    const el = spotlightRef.current;
                    if (!el) return;
                    const maxScroll = el.scrollWidth - el.clientWidth;
                    el.scrollTo({left: idx === 0 ? 0 : maxScroll, behavior: 'smooth'});
                  }}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    spotlightIndex === idx ? 'w-5 bg-[#17324D]' : 'w-1.5 bg-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Ultra-Compact Unified Search & Filter Dock */}
      <div className="delora-panel space-y-2.5 p-2.5 sm:flex sm:items-center sm:justify-between sm:gap-3 sm:space-y-0 sm:p-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama kegiatan, lokasi, pembimbing..."
            className="h-[42px] w-full rounded-full border border-transparent bg-[#F5F8FC] pr-9 pl-10 text-[13px] text-[#1D2939] placeholder-[#667085] transition-colors focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#667085] hover:bg-white hover:text-[#17324D]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:shrink-0">
          {/* Category Segmented Tabs */}
          <div className="grid grid-cols-3 rounded-full bg-[#F5F8FC] p-1 sm:inline-flex">
            {(['Semua', 'Sanksos', 'Jamkar'] as const).map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`relative min-h-[36px] rounded-full px-2 py-1 text-[12px] font-medium transition-colors sm:px-3 whitespace-nowrap ${
                    active ? 'text-[#17324D]' : 'text-[#667085] hover:text-[#1D2939]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="act-cat-pill"
                      transition={{type: 'spring', stiffness: 420, damping: 32}}
                      className="absolute inset-0 rounded-full bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Status Segmented Tabs */}
          <div className="grid grid-cols-3 rounded-full bg-[#F5F8FC] p-1 sm:inline-flex">
            {(['Semua', 'Tersedia', 'Terdaftar'] as const).map((st) => {
              const active = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`relative min-h-[36px] rounded-full px-2 py-1 text-[12px] font-medium transition-colors sm:px-3 whitespace-nowrap ${
                    active ? 'text-white' : 'text-[#667085] hover:text-[#1D2939]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="act-status-pill"
                      transition={{type: 'spring', stiffness: 420, damping: 32}}
                      className="absolute inset-0 rounded-full bg-[#17324D]"
                    />
                  )}
                  <span className="relative z-10">{st}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Activity Feed: Compact Calendar-Stub Passes (1-col Mobile, 2-col Desktop) */}
      {filteredActivities.length === 0 ? (
        <EmptyState
          title="Tidak ada kegiatan ditemukan"
          description="Coba ubah filter atau kata kunci pencarian."
          actionLabel="Reset Filter"
          onAction={() => {
            setSearch('');
            setCategoryFilter('Semua');
            setStatusFilter('Semua');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3">
          {filteredActivities.map((act, idx) => {
            const isRegistered = registeredActivityIds.includes(act.id);
            const sisa = Math.max(0, act.kapasitasTotal - act.kapasitasTerisi);
            const fillRatio = Math.min(1, act.kapasitasTerisi / Math.max(1, act.kapasitasTotal));
            const conflict = checkScheduleConflict(act);
            const isFull = act.status === 'Penuh' || act.status === 'Ditutup';
            const {dayNum, dayShort} = parseDateParts(act.tanggal, act.hari);

            return (
              <motion.div
                key={act.id}
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: Math.min(idx * 0.035, 0.25), duration: 0.22}}
                onClick={() => setSelectedActivity(act)}
                className="delora-row-card group flex cursor-pointer items-center gap-3 p-3 sm:p-3.5"
              >
                {/* Left Compact Calendar Date & Hour Stub */}
                <div
                  className={`flex h-[68px] w-[54px] shrink-0 flex-col items-center justify-center rounded-2xl transition-colors ${
                    isRegistered
                      ? 'bg-[#17324D] text-white'
                      : act.kategori === 'Sanksos'
                        ? 'bg-[#EAF2FA] text-[#17324D]'
                        : 'bg-[#E6F5F5] text-[#168C8C]'
                  }`}
                >
                  <span
                    className={`text-[10px] font-medium uppercase ${
                      isRegistered ? 'text-white/75' : 'opacity-75'
                    }`}
                  >
                    {dayShort}
                  </span>
                  <span className="font-display text-[19px] font-bold leading-tight tabular-nums">
                    {dayNum}
                  </span>
                  <span
                    className={`text-[10px] font-semibold tabular-nums ${
                      isRegistered ? 'text-[#2DD4BF]' : ''
                    }`}
                  >
                    +{act.jumlahJam}j
                  </span>
                </div>

                {/* Middle Compact Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium tabular-nums">
                    <span
                      className={`font-semibold ${
                        act.kategori === 'Sanksos' ? 'text-[#2563A6]' : 'text-[#168C8C]'
                      }`}
                    >
                      {act.kategori}
                    </span>
                    <span className="text-[#CBD5E1]" aria-hidden="true">
                      ·
                    </span>
                    {isRegistered ? (
                      <span className="font-semibold text-[#27865B]">Terdaftar</span>
                    ) : isFull ? (
                      <span className="font-semibold text-[#C58A28]">{act.status}</span>
                    ) : (
                      <span className="text-[#667085]">Sisa {sisa}/{act.kapasitasTotal}</span>
                    )}
                    {conflict && !isRegistered && (
                      <>
                        <span className="text-[#CBD5E1]" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-semibold text-[#C44747]">Bentrok</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-0.5 truncate text-[14px] font-semibold text-[#17324D] group-hover:text-[#2563A6]">
                    {act.nama}
                  </h3>

                  <div className="mt-0.5 truncate text-[12px] text-[#667085] tabular-nums">
                    {act.jamMulai}–{act.jamSelesai} · {act.lokasi}
                  </div>

                  {/* Subtle Hairline Capacity Fill Meter */}
                  <div className="mt-1.5 h-1 w-24 overflow-hidden rounded-full bg-[#F1F5F9]">
                    <div
                      className={`h-full rounded-full ${
                        isFull
                          ? 'bg-[#C58A28]'
                          : act.kategori === 'Sanksos'
                            ? 'bg-[#2563A6]'
                            : 'bg-[#168C8C]'
                      }`}
                      style={{width: `${Math.round(fillRatio * 100)}%`}}
                    />
                  </div>
                </div>

                {/* Right Single Thumb-Friendly CTA */}
                <div className="flex shrink-0 items-center gap-1">
                  {isRegistered ? (
                    <motion.button
                      type="button"
                      whileTap={{scale: 0.92}}
                      onClick={(e) => {
                        e.stopPropagation();
                        unregisterActivity(act.id);
                      }}
                      aria-label={`Batalkan ${act.nama}`}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[#EEF7F2] px-3.5 py-2 text-[12px] font-semibold text-[#27865B] transition-colors hover:bg-[#FDF2F2] hover:text-[#C44747] whitespace-nowrap"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Ikut</span>
                    </motion.button>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{scale: 0.92}}
                      disabled={isFull}
                      onClick={(e) => {
                        e.stopPropagation();
                        registerActivity(act.id);
                      }}
                      className="min-h-[44px] rounded-full bg-[#2563A6] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#1E528B] disabled:cursor-not-allowed disabled:bg-[#E2E8F0] disabled:text-[#94A3B8] whitespace-nowrap"
                    >
                      {isFull ? 'Penuh' : 'Daftar'}
                    </motion.button>
                  )}
                  <ChevronRight className="hidden h-4 w-4 text-[#CBD5E1] sm:block" />
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Rich Mosaic Bottom Sheet Modal */}
      <AnimatePresence>
        {selectedActivity && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#17324D]/45 backdrop-blur-xs sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedActivity(null)}
          >
            <motion.div
              initial={{y: 48, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 48, opacity: 0}}
              transition={{type: 'spring', stiffness: 380, damping: 32}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-t-[28px] bg-white pb-8 shadow-[0_24px_60px_-15px_rgba(23,50,77,0.28)] sm:rounded-[24px] sm:pb-6"
            >
              {/* Geometric Mosaic Banner Header */}
              <div className="delora-contour relative overflow-hidden bg-[#17324D] px-6 pt-3 pb-5 text-white">
                <DeloraMosaicOrnament className="absolute -top-2 -right-2 h-32 w-32 opacity-85" />
                <div className="relative z-10 mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/30 sm:hidden" />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[12px] font-medium text-[#7CC4FA]">
                      {selectedActivity.kategori} · +{selectedActivity.jumlahJam} jam ·{' '}
                      {registeredActivityIds.includes(selectedActivity.id)
                        ? 'Terdaftar'
                        : selectedActivity.status}
                    </div>
                    <h2 className="mt-1.5 text-[18px] font-semibold leading-snug text-white">
                      {selectedActivity.nama}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(null)}
                    aria-label="Tutup detail kegiatan"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Animated Quota Fill Indicator */}
                <div className="relative z-10 mt-4">
                  <div className="flex items-center justify-between text-[11px] text-white/80 tabular-nums">
                    <span>Keterisian Kuota</span>
                    <span>
                      {selectedActivity.kapasitasTerisi} / {selectedActivity.kapasitasTotal} peserta
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      initial={{scaleX: 0}}
                      animate={{
                        scaleX: Math.min(
                          1,
                          selectedActivity.kapasitasTerisi /
                            Math.max(1, selectedActivity.kapasitasTotal)
                        ),
                      }}
                      transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                      className="h-full w-full origin-left rounded-full bg-[#2DD4BF]"
                    />
                  </div>
                </div>
              </div>

              <div className="px-6 pt-5">
                <p className="text-[13px] leading-relaxed text-[#667085]">
                  {selectedActivity.deskripsi}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-[#F5F8FC] p-4 text-[13px] text-[#1D2939]">
                  <div className="flex items-start gap-2">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#2563A6]" />
                    <div>
                      <div className="text-[11px] text-[#667085]">Waktu</div>
                      <div className="mt-0.5 font-medium tabular-nums">
                        {selectedActivity.hari}, {selectedActivity.tanggal} ·{' '}
                        {selectedActivity.jamMulai}–{selectedActivity.jamSelesai}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#168C8C]" />
                    <div>
                      <div className="text-[11px] text-[#667085]">Lokasi</div>
                      <div className="mt-0.5 font-medium">{selectedActivity.lokasi}</div>
                    </div>
                  </div>
                  <div className="col-span-2 flex items-start gap-2 pt-1">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-[#2563A6]" />
                    <div>
                      <div className="text-[11px] text-[#667085]">Pembimbing Kegiatan</div>
                      <div className="mt-0.5 font-medium">{selectedActivity.pembimbingNama}</div>
                    </div>
                  </div>
                </div>

                {checkScheduleConflict(selectedActivity) && (
                  <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-[#FDF2F2] p-3.5 text-[13px] text-[#9F2D2D]">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#C44747]" />
                    <span>
                      Bentrok dengan {checkScheduleConflict(selectedActivity)?.judul}.
                    </span>
                  </div>
                )}

                <div className="mt-5 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedActivity(null)}
                    className="min-h-[44px] rounded-full bg-[#F5F8FC] px-4 py-2 text-[13px] font-medium text-[#1D2939] hover:bg-[#EAF2FA]"
                  >
                    Tutup
                  </button>
                  {registeredActivityIds.includes(selectedActivity.id) ? (
                    <button
                      type="button"
                      onClick={() => {
                        unregisterActivity(selectedActivity.id);
                        setSelectedActivity(null);
                      }}
                      className="min-h-[44px] flex-1 rounded-full bg-[#FDF2F2] px-5 py-2 text-[13px] font-semibold text-[#C44747] hover:bg-[#FCE3E3] sm:flex-none"
                    >
                      Batalkan Pendaftaran
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={
                        selectedActivity.status === 'Penuh' ||
                        selectedActivity.status === 'Ditutup'
                      }
                      onClick={() => {
                        registerActivity(selectedActivity.id);
                        setSelectedActivity(null);
                      }}
                      className="min-h-[44px] flex-1 rounded-full bg-[#2563A6] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#1E528B] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] sm:flex-none"
                    >
                      Daftar Sekarang
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
