import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Plus, X} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {ObligationCategory} from '../../types/delora';
import {AssignmentStatusLabel, CategoryLabel} from '../../components/ui/StatusText';

export function AdminAssignments() {
  const {students, assignments, adminCreateAssignment} = useDelora();
  const [modalOpen, setModalOpen] = useState(false);

  const [mahasiswaId, setMahasiswaId] = useState(students[0]?.id ?? '');
  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState<ObligationCategory>('Sanksos');
  const [jumlahJam, setJumlahJam] = useState(2);
  const [tenggat, setTenggat] = useState('05 Des 2026');
  const [lokasi, setLokasi] = useState('Gedung Kemahasiswaan');
  const [deskripsi, setDeskripsi] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim()) return;
    adminCreateAssignment({
      mahasiswaId,
      judul: judul.trim(),
      kategori,
      jumlahJam,
      tenggat: tenggat.trim(),
      lokasi: lokasi.trim(),
      deskripsi:
        deskripsi.trim() ||
        'Penugasan langsung dari Bagian Kemahasiswaan untuk percepatan pemenuhan jam kewajiban.',
    });
    setModalOpen(false);
    setJudul('');
    setDeskripsi('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
            Penugasan Mahasiswa
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#2563A6] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E528B] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Beri Penugasan</span>
        </button>
      </div>

      <section>
        <div className="space-y-3 md:hidden">
          {assignments.map((task) => (
            <div key={task.id} className="delora-row-card space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <CategoryLabel kategori={task.kategori} />
                <AssignmentStatusLabel status={task.status} />
              </div>
              <div className="text-[15px] font-semibold text-[#17324D]">{task.judul}</div>
              <div className="text-[13px] font-medium text-[#1D2939]">
                {task.mahasiswaNama} ·{' '}
                <span className="font-mono text-[#667085]">{task.mahasiswaNim}</span>
              </div>
              <div className="text-[12px] text-[#667085] tabular-nums">
                {task.lokasi} · Tenggat {task.tenggat} · {task.jumlahJam}j
              </div>
            </div>
          ))}
        </div>

        <div className="delora-scroll hidden overflow-x-auto md:block">
          <table className="w-full min-w-[780px] border-separate border-spacing-y-2.5 text-left">
            <thead>
              <tr className="text-[12px] font-semibold text-[#667085]">
                <th className="px-5 py-2">Mahasiswa</th>
                <th className="px-4 py-2">Judul Penugasan</th>
                <th className="px-4 py-2">Kategori</th>
                <th className="px-4 py-2">Lokasi & Tenggat</th>
                <th className="px-4 py-2 text-right">Bobot</th>
                <th className="px-5 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="text-[14px]">
              {assignments.map((task) => (
                <tr
                  key={task.id}
                  className="bg-white shadow-[0_4px_18px_-6px_rgba(23,50,77,0.055)] transition-transform hover:-translate-y-0.5"
                >
                  <td className="rounded-l-[18px] px-5 py-4">
                    <div className="font-semibold text-[#17324D]">{task.mahasiswaNama}</div>
                    <div className="font-mono text-[12px] text-[#667085]">
                      {task.mahasiswaNim}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-[#17324D]">{task.judul}</div>
                    <div className="mt-0.5 line-clamp-1 text-[12px] text-[#667085]">
                      {task.deskripsi}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <CategoryLabel kategori={task.kategori} />
                  </td>
                  <td className="px-4 py-4 text-[13px] text-[#667085] tabular-nums">
                    <div className="font-medium text-[#1D2939]">{task.lokasi}</div>
                    <div>Tenggat: {task.tenggat}</div>
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-[13px] font-semibold text-[#17324D] tabular-nums">
                    {task.jumlahJam} jam
                  </td>
                  <td className="rounded-r-[18px] px-5 py-4">
                    <AssignmentStatusLabel status={task.status} />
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
                <h2 className="text-[18px] font-semibold text-[#17324D]">
                  Buat Penugasan Mahasiswa
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup dialog"
                  className="rounded-full p-2 text-[#667085] hover:bg-[#F5F8FC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[#1D2939]">
                  Pilih Mahasiswa
                </label>
                <select
                  value={mahasiswaId}
                  onChange={(e) => setMahasiswaId(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nim} — {s.nama} (Sisa Sanksos:{' '}
                      {Math.max(0, s.sanksosTarget - s.sanksosSelesai)}j, Jamkar:{' '}
                      {Math.max(0, s.jamkarTarget - s.jamkarSelesai)}j)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1D2939]">
                  Judul Penugasan
                </label>
                <input
                  type="text"
                  required
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  placeholder="Contoh: Inventarisasi Peralatan Ruang Rapat Kemahasiswaan"
                  className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px] focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[13px] font-medium text-[#1D2939]">Kategori</label>
                  <select
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value as ObligationCategory)}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3 py-2.5 text-[13px]"
                  >
                    <option value="Sanksos">Sanksos</option>
                    <option value="Jamkar">Jamkar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1D2939]">Jam</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={jumlahJam}
                    onChange={(e) => setJumlahJam(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3 py-2.5 font-mono text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#1D2939]">Tenggat</label>
                  <input
                    type="text"
                    required
                    value={tenggat}
                    onChange={(e) => setTenggat(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3 py-2.5 text-[13px]"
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
                  className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1D2939]">
                  Instruksi Tugas
                </label>
                <textarea
                  rows={2}
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  placeholder="Rincian pelaksanaan yang harus dilaporkan mahasiswa..."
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
                  Kirim Penugasan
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
