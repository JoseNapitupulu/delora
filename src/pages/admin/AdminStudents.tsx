import {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {CheckCircle2, ChevronLeft, ChevronRight, Clock, Search, X} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {StudentRecord} from '../../types/delora';
import {EmptyState} from '../../components/ui/EmptyState';

const PAGE_SIZE = 5;

export function AdminStudents() {
  const {students, evidences} = useDelora();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Belum Tuntas' | 'Tuntas'>('Semua');
  const [prodiFilter, setProdiFilter] = useState('Semua');
  const [page, setPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);

  const prodiOptions = useMemo(
    () => ['Semua', ...Array.from(new Set(students.map((s) => s.prodi)))],
    [students]
  );

  const filtered = useMemo(() => {
    return students.filter((st) => {
      const isComplete =
        st.sanksosSelesai >= st.sanksosTarget && st.jamkarSelesai >= st.jamkarTarget;
      if (statusFilter === 'Tuntas' && !isComplete) return false;
      if (statusFilter === 'Belum Tuntas' && isComplete) return false;
      if (prodiFilter !== 'Semua' && st.prodi !== prodiFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          st.nama.toLowerCase().includes(q) ||
          st.nim.toLowerCase().includes(q) ||
          st.prodi.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [students, statusFilter, prodiFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
          Data Mahasiswa
        </h1>
      </div>

      <section className="space-y-4">
        <div className="delora-panel flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Cari NIM atau nama mahasiswa..."
              className="w-full rounded-full border border-transparent bg-[#F5F8FC] py-2 pr-4 pl-10 text-[13px] focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-full bg-[#F5F8FC] p-1">
              {(['Semua', 'Belum Tuntas', 'Tuntas'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all whitespace-nowrap ${
                    statusFilter === st
                      ? 'bg-white text-[#17324D] shadow-xs'
                      : 'text-[#667085] hover:text-[#1D2939]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <select
              value={prodiFilter}
              onChange={(e) => {
                setProdiFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter program studi"
              className="rounded-full bg-[#F5F8FC] px-4 py-2 text-[13px] font-medium text-[#1D2939] focus:bg-white focus:outline-none"
            >
              {prodiOptions.map((p) => (
                <option key={p} value={p}>
                  {p === 'Semua' ? 'Semua Prodi' : p}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="Data mahasiswa tidak ditemukan"
            description="Sesuaikan kata kunci NIM, nama, atau filter program studi."
            actionLabel="Reset Filter"
            onAction={() => {
              setSearch('');
              setStatusFilter('Semua');
              setProdiFilter('Semua');
            }}
          />
        ) : (
          <>
            <div className="space-y-3 md:hidden">
              {paginated.map((st) => {
                const isComplete =
                  st.sanksosSelesai >= st.sanksosTarget &&
                  st.jamkarSelesai >= st.jamkarTarget;
                return (
                  <div key={st.id} className="delora-row-card space-y-2.5 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[15px] font-semibold text-[#17324D]">{st.nama}</div>
                        <div className="font-mono text-[12px] text-[#667085]">
                          {st.nim} · {st.prodi}
                        </div>
                      </div>
                      {isComplete ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF7F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#27865B]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Tuntas
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF6E7] px-2.5 py-0.5 text-[11px] font-semibold text-[#C58A28]">
                          <Clock className="h-3.5 w-3.5" />
                          Belum Tuntas
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[13px]">
                      <div className="flex items-center gap-3 font-mono tabular-nums">
                        <span className="text-[#17324D]">
                          Sanksos: {st.sanksosSelesai}/{st.sanksosTarget}j
                        </span>
                        <span className="text-[#168C8C]">
                          Jamkar: {st.jamkarSelesai}/{st.jamkarTarget}j
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedStudent(st)}
                        className="min-h-[44px] rounded-full bg-[#F5F8FC] px-4 py-1 text-[12px] font-medium text-[#1D2939] hover:bg-[#EAF2FA]"
                      >
                        Detail
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="delora-scroll hidden overflow-x-auto md:block">
              <table className="w-full min-w-[820px] border-separate border-spacing-y-2.5 text-left">
                <thead>
                  <tr className="text-[12px] font-semibold text-[#667085]">
                    <th className="px-5 py-2">NIM</th>
                    <th className="px-4 py-2">Nama Mahasiswa</th>
                    <th className="px-4 py-2">Program Studi</th>
                    <th className="px-4 py-2 text-right">Sanksos</th>
                    <th className="px-4 py-2 text-right">Jamkar</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-5 py-2 text-right">Rincian</th>
                  </tr>
                </thead>
                <tbody className="text-[14px]">
                  {paginated.map((st) => {
                    const isComplete =
                      st.sanksosSelesai >= st.sanksosTarget &&
                      st.jamkarSelesai >= st.jamkarTarget;
                    return (
                      <tr
                        key={st.id}
                        className="bg-white shadow-[0_4px_18px_-6px_rgba(23,50,77,0.055)] transition-transform hover:-translate-y-0.5"
                      >
                        <td className="rounded-l-[18px] px-5 py-4 font-mono text-[13px] font-medium text-[#17324D] tabular-nums">
                          {st.nim}
                        </td>
                        <td className="px-4 py-4 font-semibold text-[#17324D]">{st.nama}</td>
                        <td className="px-4 py-4 text-[13px] text-[#667085]">
                          {st.prodi} · {st.angkatan}
                        </td>
                        <td className="px-4 py-4 text-right font-mono text-[13px] text-[#17324D] tabular-nums">
                          {st.sanksosSelesai} / {st.sanksosTarget} jam
                        </td>
                        <td className="px-4 py-4 text-right font-mono text-[13px] text-[#168C8C] tabular-nums">
                          {st.jamkarSelesai} / {st.jamkarTarget} jam
                        </td>
                        <td className="px-4 py-4">
                          {isComplete ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF7F2] px-3 py-1 text-[12px] font-medium text-[#27865B]">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Tuntas
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6E7] px-3 py-1 text-[12px] font-medium text-[#C58A28]">
                              <Clock className="h-3.5 w-3.5" />
                              Belum Tuntas
                            </span>
                          )}
                        </td>
                        <td className="rounded-r-[18px] px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedStudent(st)}
                            className="rounded-full bg-[#F5F8FC] px-3.5 py-1.5 text-[12px] font-medium text-[#1D2939] hover:bg-[#EAF2FA]"
                          >
                            Lihat Detail
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="delora-panel flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-[12px] text-[#667085] sm:text-[13px]">
              <span className="tabular-nums">
                Menampilkan {(currentPage - 1) * PAGE_SIZE + 1}–
                {Math.min(currentPage * PAGE_SIZE, filtered.length)} dari {filtered.length}{' '}
                mahasiswa
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-label="Halaman sebelumnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8FC] text-[#1D2939] hover:bg-[#EAF2FA] disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 font-mono text-[12px] font-medium text-[#17324D] tabular-nums">
                  {currentPage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Halaman berikutnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8FC] text-[#1D2939] hover:bg-[#EAF2FA] disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Modal Detail Mahasiswa */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#17324D]/45 backdrop-blur-xs sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedStudent(null)}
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
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[12px] text-[#667085]">{selectedStudent.nim}</p>
                  <h2 className="mt-0.5 text-[19px] font-semibold text-[#17324D]">
                    {selectedStudent.nama}
                  </h2>
                  <p className="text-[13px] text-[#667085]">
                    {selectedStudent.prodi} · Angkatan {selectedStudent.angkatan}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                  aria-label="Tutup rincian mahasiswa"
                  className="rounded-full p-2 text-[#667085] hover:bg-[#F5F8FC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

            <div className="mt-5 grid grid-cols-2 gap-4 rounded-2xl bg-[#F5F8FC] p-4">
              <div>
                <div className="text-[12px] font-medium text-[#667085]">Kewajiban Sanksos</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-[#17324D] tabular-nums">
                  {selectedStudent.sanksosSelesai} / {selectedStudent.sanksosTarget} jam
                </div>
              </div>
              <div>
                <div className="text-[12px] font-medium text-[#667085]">Kewajiban Jamkar</div>
                <div className="mt-1 font-mono text-[18px] font-semibold text-[#168C8C] tabular-nums">
                  {selectedStudent.jamkarSelesai} / {selectedStudent.jamkarTarget} jam
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-[13px] font-semibold text-[#17324D]">
                Bukti Kegiatan Tercatat
              </div>
              <div className="mt-2 max-h-44 space-y-2 overflow-y-auto">
                {evidences.filter((e) => e.mahasiswaId === selectedStudent.id).length === 0 ? (
                  <p className="text-[13px] text-[#667085]">
                    Belum ada pengajuan bukti terbaru dari mahasiswa ini.
                  </p>
                ) : (
                  evidences
                    .filter((e) => e.mahasiswaId === selectedStudent.id)
                    .map((ev) => (
                      <div
                        key={ev.id}
                        className="flex items-center justify-between rounded-2xl bg-[#F5F8FC] px-3.5 py-2.5 text-[13px]"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="truncate font-medium text-[#17324D]">
                            {ev.judulKegiatan}
                          </div>
                          <div className="text-[11px] text-[#667085]">
                            {ev.kategori} · {ev.jumlahJam} jam · {ev.stage}
                          </div>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="min-h-[44px] w-full rounded-full bg-[#17324D] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#10253A] sm:w-auto"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
