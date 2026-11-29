import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AlertCircle,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Image as ImageIcon,
  MapPin,
  PenLine,
  Send,
  Upload,
  X,
} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {PHOTO_EVIDENCE} from '../../data/initialData';
import {ObligationCategory} from '../../types/delora';
import {DeloraMosaicOrnament} from '../../components/ui/DeloraMosaic';
import {CategoryLabel, VerificationStageLabel} from '../../components/ui/StatusText';
import {VerificationTimeline} from '../../components/ui/VerificationTimeline';
import {ConfirmDialog} from '../../components/ui/ConfirmDialog';
import {EmptyState} from '../../components/ui/EmptyState';

const SAMPLE_PHOTOS = [
  {label: 'Taman', url: PHOTO_EVIDENCE.garden},
  {label: 'Perpus', url: PHOTO_EVIDENCE.library},
  {label: 'Lab', url: PHOTO_EVIDENCE.lab},
  {label: 'Seminar', url: PHOTO_EVIDENCE.seminar},
];

export function StudentEvidence() {
  const {
    currentStudent,
    activities,
    registeredActivityIds,
    assignments,
    evidences,
    submitEvidence,
  } = useDelora();

  const myActivities = activities.filter((a) => registeredActivityIds.includes(a.id));
  const myAssignments = assignments.filter(
    (a) => a.mahasiswaId === currentStudent.id && a.status !== 'Selesai'
  );
  const myEvidences = evidences.filter((e) => e.mahasiswaId === currentStudent.id);

  const sourceOptions = [
    ...myActivities.map((a) => ({
      value: `act:${a.id}`,
      sourceType: 'kegiatan' as const,
      sourceLabel: 'Kegiatan Terdaftar',
      label: `[${a.kategori}] ${a.nama}`,
      judul: a.nama,
      kategori: a.kategori,
      lokasi: a.lokasi,
      tanggal: a.tanggal,
      jam: a.jumlahJam,
      kegiatanId: a.id,
      penugasanId: undefined,
    })),
    ...myAssignments.map((t) => ({
      value: `tgs:${t.id}`,
      sourceType: 'penugasan' as const,
      sourceLabel: 'Penugasan Aktif',
      label: `[Penugasan ${t.kategori}] ${t.judul}`,
      judul: t.judul,
      kategori: t.kategori,
      lokasi: t.lokasi,
      tanggal: t.tenggat,
      jam: t.jumlahJam,
      kegiatanId: undefined,
      penugasanId: t.id,
    })),
  ];

  const [selectedSource, setSelectedSource] = useState<string>(
    sourceOptions[0]?.value ?? 'custom'
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerFilter, setPickerFilter] = useState<'semua' | 'kegiatan' | 'penugasan'>('semua');
  const [customTitle, setCustomTitle] = useState('');
  const [customCategory, setCustomCategory] = useState<ObligationCategory>('Jamkar');
  const [customLocation, setCustomLocation] = useState('Area Kampus');
  const [hours, setHours] = useState<number>(sourceOptions[0]?.jam ?? 2);
  const [notes, setNotes] = useState('');
  const [photoUrl, setPhotoUrl] = useState<string>(PHOTO_EVIDENCE.garden);
  const [formError, setFormError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const currentOpt = sourceOptions.find((o) => o.value === selectedSource);
  const filteredSourceOptions = sourceOptions.filter((opt) =>
    pickerFilter === 'semua' ? true : opt.sourceType === pickerFilter
  );

  const handleSourceChange = (val: string) => {
    setSelectedSource(val);
    const found = sourceOptions.find((o) => o.value === val);
    if (found) setHours(found.jam);
    if (formError) setFormError('');
    setPickerOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = currentOpt ? currentOpt.judul : customTitle.trim();
    if (!title) {
      setFormError('Pilih kegiatan atau masukkan nama kegiatan.');
      return;
    }
    if (!notes.trim() || notes.trim().length < 6) {
      setFormError('Tambahkan ringkasan singkat pelaksanaan kegiatan.');
      return;
    }
    setFormError('');
    setConfirmOpen(true);
  };

  const handleConfirmSubmit = () => {
    const title = currentOpt ? currentOpt.judul : customTitle.trim();
    const kategori = currentOpt ? currentOpt.kategori : customCategory;
    const lokasi = currentOpt ? currentOpt.lokasi : customLocation.trim() || 'Area Kampus';
    const tanggal = currentOpt ? currentOpt.tanggal : '25 Nov 2026';

    submitEvidence({
      kegiatanId: currentOpt?.kegiatanId,
      penugasanId: currentOpt?.penugasanId,
      judulKegiatan: title,
      kategori,
      tanggalPelaksanaan: tanggal,
      lokasi,
      jumlahJam: hours,
      catatanMahasiswa: notes.trim(),
      fotoUrl: photoUrl,
    });

    setConfirmOpen(false);
    setNotes('');
    setCustomTitle('');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
        Bukti Kegiatan
      </h1>

      {/* Alur Verifikasi Ringkas */}
      <section className="delora-panel px-6 py-5">
        <VerificationTimeline stage="Menunggu Verifikasi Kemahasiswaan" />
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Kirim Bukti */}
        <section className="delora-panel p-5 sm:p-6 lg:col-span-5">
          <h2 className="text-[17px] font-semibold text-[#17324D]">Unggah Bukti Baru</h2>

          <form onSubmit={handleRequestSubmit} className="mt-4 space-y-4">
            <div>
              <span className="block text-[12px] font-medium text-[#667085]">
                Kegiatan / Penugasan
              </span>
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={pickerOpen}
                className="group mt-1.5 flex min-h-[64px] w-full items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0]/80 bg-[#F5F8FC] px-3.5 py-3 text-left transition-all hover:border-[#2563A6]/35 hover:bg-[#EAF2FA]/65 active:scale-[0.99]"
              >
                {currentOpt ? (
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <CategoryLabel kategori={currentOpt.kategori} />
                      <span className="font-medium text-[#667085]">
                        {currentOpt.sourceLabel}
                      </span>
                      <span className="text-[#CBD5E1]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono font-semibold text-[#17324D] tabular-nums">
                        {currentOpt.jam}j
                      </span>
                    </div>
                    <div className="mt-1 truncate text-[13px] font-semibold text-[#17324D]">
                      {currentOpt.judul}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-[#667085] tabular-nums">
                      {currentOpt.tanggal} · {currentOpt.lokasi}
                    </div>
                  </div>
                ) : (
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2563A6]">
                      <PenLine className="h-3.5 w-3.5 shrink-0" />
                      <span>Input Manual</span>
                    </div>
                    <div className="mt-0.5 truncate text-[13px] font-semibold text-[#17324D]">
                      {customTitle.trim() || 'Kegiatan Lainnya'}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#667085]">
                      Ketuk untuk memilih kegiatan atau penugasan terdaftar
                    </div>
                  </div>
                )}

                <span className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-white px-3 text-[11px] font-semibold text-[#2563A6] shadow-xs transition-colors group-hover:bg-[#17324D] group-hover:text-white">
                  <span>Pilih</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>

            {selectedSource === 'custom' && (
              <div className="space-y-3 rounded-2xl bg-[#F5F8FC] p-3.5">
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Nama kegiatan"
                  className="min-h-[44px] w-full rounded-xl border border-transparent bg-white px-3 py-2 text-[13px] focus:border-[#2563A6]/30 focus:outline-none"
                />
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="grid grid-cols-2 gap-1 rounded-xl bg-white p-1">
                    {(['Sanksos', 'Jamkar'] as ObligationCategory[]).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCustomCategory(cat)}
                        className={`min-h-[36px] rounded-lg px-2 py-1 text-[12px] font-semibold transition-colors ${
                          customCategory === cat
                            ? 'bg-[#17324D] text-white'
                            : 'text-[#667085] hover:text-[#1D2939]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    placeholder="Lokasi"
                    className="min-h-[44px] rounded-xl border border-transparent bg-white px-3 py-2 text-[13px] focus:border-[#2563A6]/30 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="hours-input" className="block text-[12px] font-medium text-[#667085]">
                Jumlah Jam
              </label>
              <input
                id="hours-input"
                type="number"
                min={1}
                max={8}
                value={hours}
                onChange={(e) => setHours(Math.max(1, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 font-mono text-[14px] text-[#1D2939] tabular-nums transition-colors focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-[12px] font-medium text-[#667085]">Foto Dokumentasi</span>
              <div className="mt-1.5 overflow-hidden rounded-2xl bg-[#F5F8FC]">
                <img
                  src={photoUrl}
                  alt="Pratinjau foto bukti"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#1D2939] shadow-xs hover:bg-[#EAF2FA]">
                    <Upload className="h-3.5 w-3.5 text-[#2563A6]" />
                    <span>Pilih Foto</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  <div className="flex flex-wrap items-center gap-1">
                    {SAMPLE_PHOTOS.map((sp) => (
                      <button
                        key={sp.label}
                        type="button"
                        onClick={() => setPhotoUrl(sp.url)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          photoUrl === sp.url
                            ? 'bg-[#17324D] text-white'
                            : 'bg-white text-[#667085] hover:text-[#1D2939]'
                        }`}
                      >
                        <Camera className="mr-0.5 inline h-3 w-3" />
                        {sp.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="notes-input" className="block text-[12px] font-medium text-[#667085]">
                Catatan Singkat
              </label>
              <textarea
                id="notes-input"
                rows={2}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Ringkasan pekerjaan yang dilakukan..."
                className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px] text-[#1D2939] transition-colors focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
              />
            </div>

            {formError && (
              <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#C44747]">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#2563A6] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E528B]"
            >
              <Send className="h-4 w-4" />
              <span>Kirim Bukti</span>
            </button>
          </form>
        </section>

        {/* Daftar Pengajuan */}
        <section className="space-y-3.5 lg:col-span-7">
          <h2 className="px-1 text-[17px] font-semibold text-[#17324D]">
            Riwayat Pengajuan ({myEvidences.length})
          </h2>

          {myEvidences.length === 0 ? (
            <EmptyState
              title="Belum ada bukti dikirim"
              description="Gunakan formulir di samping untuk mengirim dokumentasi."
              icon={<ImageIcon className="h-5 w-5" />}
            />
          ) : (
            <div className="space-y-3.5">
              {myEvidences.map((ev) => (
                <article key={ev.id} className="delora-row-card p-4 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <img
                      src={ev.fotoUrl}
                      alt={ev.judulKegiatan}
                      referrerPolicy="no-referrer"
                      className="h-28 w-full shrink-0 rounded-2xl object-cover sm:w-40"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <CategoryLabel kategori={ev.kategori} />
                          <span className="rounded-full bg-[#EAF2FA] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#17324D] tabular-nums">
                            {ev.jumlahJam}j
                          </span>
                        </div>
                        <VerificationStageLabel stage={ev.stage} />
                      </div>

                      <h3 className="mt-2 text-[15px] font-semibold text-[#17324D]">
                        {ev.judulKegiatan}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#667085] tabular-nums">
                        {ev.tanggalPelaksanaan} · {ev.lokasi}
                      </p>

                      {ev.alasanPenolakan && (
                        <p className="mt-2 rounded-xl bg-[#FDF2F2] px-3 py-2 text-[12px] text-[#9F2D2D]">
                          <strong>Alasan penolakan:</strong> {ev.alasanPenolakan}
                        </p>
                      )}

                      {ev.stage === 'Terverifikasi' && (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#27865B]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Progres jam telah diperbarui
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl bg-[#F5F8FC]/80 px-3.5 py-3">
                    <VerificationTimeline stage={ev.stage} compact />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Bottom Sheet / Modal Pemilih Kegiatan & Penugasan */}
      <AnimatePresence>
        {pickerOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#17324D]/45 backdrop-blur-xs sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Pilih Kegiatan atau Penugasan"
            onClick={() => setPickerOpen(false)}
          >
            <motion.div
              initial={{y: 48, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 48, opacity: 0}}
              transition={{type: 'spring', stiffness: 380, damping: 32}}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[86dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-white shadow-[0_24px_60px_-15px_rgba(23,50,77,0.3)] sm:rounded-[24px]"
            >
              {/* Navy Mosaic Header */}
              <div className="delora-contour relative shrink-0 overflow-hidden bg-[#17324D] px-5 pt-3 pb-4 text-white sm:px-6 sm:pt-5">
                <DeloraMosaicOrnament className="absolute -top-2 -right-2 h-28 w-28 opacity-85" />
                <div className="relative z-10 mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/30 sm:hidden" />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-[#7CC4FA]">
                      Unggah Bukti Baru
                    </div>
                    <h2 className="mt-0.5 text-[18px] font-semibold text-white">
                      Pilih Kegiatan / Penugasan
                    </h2>
                    <p className="mt-0.5 text-[12px] text-white/75 tabular-nums">
                      {myActivities.length} kegiatan terdaftar · {myAssignments.length} penugasan
                      aktif
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPickerOpen(false)}
                    aria-label="Tutup pemilih kegiatan"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Segmented Filter inside Picker */}
                <div className="relative z-10 mt-4 grid grid-cols-3 gap-1 rounded-full bg-white/12 p-1">
                  {(
                    [
                      {id: 'semua', label: `Semua (${sourceOptions.length})`},
                      {id: 'kegiatan', label: `Kegiatan (${myActivities.length})`},
                      {id: 'penugasan', label: `Tugas (${myAssignments.length})`},
                    ] as const
                  ).map((tab) => {
                    const active = pickerFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPickerFilter(tab.id)}
                        className={`relative min-h-[36px] rounded-full px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap sm:text-[12px] ${
                          active ? 'text-[#17324D]' : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="evidence-picker-tab"
                            transition={{type: 'spring', stiffness: 420, damping: 32}}
                            className="absolute inset-0 rounded-full bg-white shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scrollable Option Cards */}
              <div className="delora-scroll min-h-0 flex-1 space-y-2.5 overflow-y-auto px-5 py-4 pb-6 sm:px-6">
                {filteredSourceOptions.length === 0 ? (
                  <div className="rounded-2xl bg-[#F5F8FC] px-4 py-6 text-center text-[13px] text-[#667085]">
                    Tidak ada item pada kategori ini. Pilih tab lain atau gunakan input manual di
                    bawah.
                  </div>
                ) : (
                  filteredSourceOptions.map((opt) => {
                    const isSelected = selectedSource === opt.value;
                    return (
                      <motion.button
                        key={opt.value}
                        type="button"
                        whileTap={{scale: 0.985}}
                        onClick={() => handleSourceChange(opt.value)}
                        className={`flex min-h-[76px] w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#2563A6]/40 bg-[#EAF2FA] shadow-xs'
                            : 'border-transparent bg-[#F5F8FC] hover:border-[#CBD5E1] hover:bg-white'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <CategoryLabel kategori={opt.kategori} />
                            <span
                              className={`inline-flex items-center gap-1 font-medium ${
                                opt.sourceType === 'penugasan'
                                  ? 'text-[#2563A6]'
                                  : 'text-[#168C8C]'
                              }`}
                            >
                              {opt.sourceType === 'penugasan' ? (
                                <ClipboardList className="h-3 w-3 shrink-0" />
                              ) : (
                                <CalendarDays className="h-3 w-3 shrink-0" />
                              )}
                              <span>{opt.sourceLabel}</span>
                            </span>
                            <span className="text-[#CBD5E1]" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono font-semibold text-[#17324D] tabular-nums">
                              {opt.jam} jam
                            </span>
                          </div>

                          <div className="mt-1.5 text-[14px] font-semibold leading-snug text-[#17324D]">
                            {opt.judul}
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[#667085] tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <CalendarDays className="h-3 w-3 text-[#2563A6]" />
                              {opt.tanggal}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-[#168C8C]" />
                              {opt.lokasi}
                            </span>
                          </div>
                        </div>

                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isSelected
                              ? 'bg-[#2563A6] text-white'
                              : 'bg-white text-[#CBD5E1] ring-1 ring-[#E2E8F0]'
                          }`}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                      </motion.button>
                    );
                  })
                )}

                {/* Manual / Custom Option */}
                <motion.button
                  type="button"
                  whileTap={{scale: 0.985}}
                  onClick={() => handleSourceChange('custom')}
                  className={`flex min-h-[64px] w-full items-center justify-between gap-3 rounded-2xl border border-dashed p-3.5 text-left transition-all ${
                    selectedSource === 'custom'
                      ? 'border-[#2563A6] bg-[#EAF2FA]'
                      : 'border-[#CBD5E1] bg-white hover:border-[#2563A6]/50 hover:bg-[#F5F8FC]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        selectedSource === 'custom'
                          ? 'bg-[#17324D] text-white'
                          : 'bg-[#F5F8FC] text-[#2563A6]'
                      }`}
                    >
                      <PenLine className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-[#17324D]">
                        Kegiatan Lainnya (Input Manual)
                      </div>
                      <div className="text-[11px] text-[#667085]">
                        Catat kegiatan di luar daftar terjadwal atau penugasan
                      </div>
                    </div>
                  </div>
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      selectedSource === 'custom'
                        ? 'bg-[#2563A6] text-white'
                        : 'bg-[#F5F8FC] text-[#CBD5E1]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={confirmOpen}
        title="Kirim Bukti Kegiatan?"
        description={`Bukti untuk "${
          currentOpt ? currentOpt.judul : customTitle
        }" (${hours} jam) akan dikirim ke Pembimbing Kegiatan.`}
        confirmLabel="Kirim Bukti"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
