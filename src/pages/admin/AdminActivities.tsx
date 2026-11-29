import React, {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Plus, Search, X} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {CampusActivity, ObligationCategory} from '../../types/delora';
import {ActivityStatusLabel, CategoryLabel} from '../../components/ui/StatusText';

export function AdminActivities() {
  const {activities, adminCreateActivity, adminToggleActivityStatus} = useDelora();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<'Semua' | ObligationCategory>('Semua');
  const [modalOpen, setModalOpen] = useState(false);

  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState<ObligationCategory>('Sanksos');
  const [deskripsi, setDeskripsi] = useState('');
  const [hari, setHari] = useState<CampusActivity['hari']>('Jumat');
  const [tanggal, setTanggal] = useState('04 Des 2026');
  const [jamMulai, setJamMulai] = useState('14:00');
  const [jamSelesai, setJamSelesai] = useState('16:00');
  const [lokasi, setLokasi] = useState('');
  const [jumlahJam, setJumlahJam] = useState(2);
  const [kapasitasTotal, setKapasitasTotal] = useState(12);
  const [pembimbingNama, setPembimbingNama] = useState('Ruth Tambunan, S.Kom., M.T.');

  const filtered = useMemo(() => {
    return activities.filter((a) => {
      if (catFilter !== 'Semua' && a.kategori !== catFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          a.nama.toLowerCase().includes(q) ||
          a.lokasi.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activities, catFilter, search]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !lokasi.trim()) return;
    adminCreateActivity({
      nama: nama.trim(),
      kategori,
      deskripsi:
        deskripsi.trim() ||
        'Kegiatan operasional kampus di bawah koordinasi Bagian Kemahasiswaan.',
      hari,
      tanggal: tanggal.trim(),
      jamMulai,
      jamSelesai,
      lokasi: lokasi.trim(),
      jumlahJam,
      kapasitasTotal,
      pembimbingNama,
    });
    setModalOpen(false);
    setNama('');
    setDeskripsi('');
    setLokasi('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
            Kelola Kegiatan
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#2563A6] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E528B] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Kegiatan</span>
        </button>
      </div>

      <section className="space-y-4">
        <div className="delora-panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kegiatan atau lokasi..."
              className="w-full rounded-full border border-transparent bg-[#F5F8FC] py-2 pr-4 pl-10 text-[13px] focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
            />
          </div>
          <div className="inline-flex self-start rounded-full bg-[#F5F8FC] p-1 sm:self-auto">
            {(['Semua', 'Sanksos', 'Jamkar'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                  catFilter === cat
                    ? 'bg-white text-[#17324D] shadow-xs'
                    : 'text-[#667085] hover:text-[#1D2939]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile List View */}
        <div className="space-y-3 md:hidden">
          {filtered.map((act) => (
            <div key={act.id} className="delora-row-card space-y-2.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <CategoryLabel kategori={act.kategori} />
                <ActivityStatusLabel status={act.status} />
              </div>
              <div className="text-[15px] font-semibold text-[#17324D]">{act.nama}</div>
              <div className="text-[12px] text-[#667085] tabular-nums">
                {act.hari}, {act.tanggal} · {act.jamMulai}–{act.jamSelesai} · {act.lokasi}
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="rounded-full bg-[#EAF2FA] px-3 py-1 font-mono text-[12px] font-semibold text-[#17324D] tabular-nums">
                  {act.jumlahJam}j · Kuota {act.kapasitasTerisi}/{act.kapasitasTotal}
                </span>
                <button
                  type="button"
                  onClick={() => adminToggleActivityStatus(act.id)}
                  className="min-h-[44px] rounded-full bg-[#F5F8FC] px-4 py-1.5 text-[12px] font-medium text-[#1D2939] hover:bg-[#EAF2FA]"
                >
                  {act.status === 'Ditutup' ? 'Buka' : 'Tutup Sesi'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="delora-scroll hidden overflow-x-auto md:block">
          <table className="w-full min-w-[820px] border-separate border-spacing-y-2.5 text-left">
            <thead>
              <tr className="text-[12px] font-semibold text-[#667085]">
                <th className="px-5 py-2">Kegiatan</th>
                <th className="px-4 py-2">Kategori</th>
                <th className="px-4 py-2">Jadwal & Lokasi</th>
                <th className="px-4 py-2 text-right">Jam</th>
                <th className="px-4 py-2 text-right">Terisi / Kuota</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-5 py-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-[14px]">
              {filtered.map((act) => (
                <tr
                  key={act.id}
                  className="bg-white shadow-[0_4px_18px_-6px_rgba(23,50,77,0.055)] transition-transform hover:-translate-y-0.5"
                >
                  <td className="rounded-l-[18px] px-5 py-4">
                    <div className="font-semibold text-[#17324D]">{act.nama}</div>
                    <div className="text-[12px] text-[#667085]">{act.pembimbingNama}</div>
                  </td>
                  <td className="px-4 py-4">
                    <CategoryLabel kategori={act.kategori} />
                  </td>
                  <td className="px-4 py-4 text-[13px] text-[#667085] tabular-nums">
                    <div className="font-medium text-[#1D2939]">
                      {act.hari}, {act.tanggal} · {act.jamMulai}–{act.jamSelesai}
                    </div>
                    <div>{act.lokasi}</div>
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-[13px] font-semibold text-[#17324D] tabular-nums">
                    {act.jumlahJam} jam
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-[13px] text-[#1D2939] tabular-nums">
                    {act.kapasitasTerisi}/{act.kapasitasTotal}
                  </td>
                  <td className="px-4 py-4">
                    <ActivityStatusLabel status={act.status} />
                  </td>
                  <td className="rounded-r-[18px] px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => adminToggleActivityStatus(act.id)}
                      className="rounded-full bg-[#F5F8FC] px-4 py-1.5 text-[12px] font-medium text-[#1D2939] hover:bg-[#EAF2FA] whitespace-nowrap"
                    >
                      {act.status === 'Ditutup' ? 'Buka Pendaftaran' : 'Tutup Sesi'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#17324D]/45 backdrop-blur-xs sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{y: 48, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 48, opacity: 0}}
              transition={{type: 'spring', stiffness: 380, damping: 32}}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-[28px] bg-white p-6 pb-8 shadow-[0_24px_60px_-15px_rgba(23,50,77,0.28)] sm:rounded-[24px] sm:pb-6"
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#E2E8F0] sm:hidden" />
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-semibold text-[#17324D]">Tambah Kegiatan Baru</h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup form kegiatan"
                  className="rounded-full p-2 text-[#667085] hover:bg-[#F5F8FC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[#1D2939]">
                  Nama Kegiatan
                </label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Penataan Ruang Seminar Gedung 9"
                  className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px] focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-medium text-[#1D2939]">Kategori</label>
                  <select
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value as ObligationCategory)}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                  >
                    <option value="Sanksos">Sanksos</option>
                    <option value="Jamkar">Jamkar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1D2939]">
                    Pembimbing
                  </label>
                  <input
                    type="text"
                    value={pembimbingNama}
                    onChange={(e) => setPembimbingNama(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-medium text-[#1D2939]">Hari</label>
                  <select
                    value={hari}
                    onChange={(e) => setHari(e.target.value as CampusActivity['hari'])}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                  >
                    {(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'] as const).map(
                      (h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1D2939]">Tanggal</label>
                  <input
                    type="text"
                    required
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#1D2939]">Mulai</label>
                  <input
                    type="text"
                    value={jamMulai}
                    onChange={(e) => setJamMulai(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3 py-2 font-mono text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#1D2939]">Selesai</label>
                  <input
                    type="text"
                    value={jamSelesai}
                    onChange={(e) => setJamSelesai(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3 py-2 font-mono text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#1D2939]">Jam</label>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={jumlahJam}
                    onChange={(e) => setJumlahJam(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3 py-2 font-mono text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#1D2939]">Kuota</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={kapasitasTotal}
                    onChange={(e) => setKapasitasTotal(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3 py-2 font-mono text-[13px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1D2939]">Lokasi</label>
                <input
                  type="text"
                  required
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                  placeholder="Contoh: Gedung 9 Lt. 1"
                  className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px] focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1D2939]">Deskripsi</label>
                <textarea
                  rows={2}
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  placeholder="Uraian tugas mahasiswa selama kegiatan..."
                  className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] rounded-full bg-[#F5F8FC] px-4 py-2 text-[13px] font-medium text-[#1D2939] hover:bg-[#EAF2FA]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] flex-1 rounded-full bg-[#2563A6] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#1E528B] sm:flex-none"
                >
                  Terbitkan Kegiatan
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
