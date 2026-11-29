import {useMemo, useState} from 'react';
import {useDelora} from '../../context/DeloraContext';
import {ObligationCategory, VerificationStage} from '../../types/delora';
import {CategoryLabel, VerificationStageLabel} from '../../components/ui/StatusText';
import {EmptyState} from '../../components/ui/EmptyState';

export function StudentHistory() {
  const {currentStudent, evidences, setActiveMenu} = useDelora();
  const [catFilter, setCatFilter] = useState<'Semua' | ObligationCategory>('Semua');
  const [stageFilter, setStageFilter] = useState<'Semua' | 'Terverifikasi' | 'Proses' | 'Ditolak'>(
    'Semua'
  );

  const myEvidences = useMemo(
    () => evidences.filter((e) => e.mahasiswaId === currentStudent.id),
    [evidences, currentStudent.id]
  );

  const filtered = useMemo(() => {
    return myEvidences.filter((ev) => {
      if (catFilter !== 'Semua' && ev.kategori !== catFilter) return false;
      if (stageFilter === 'Terverifikasi' && ev.stage !== 'Terverifikasi') return false;
      if (
        stageFilter === 'Proses' &&
        ev.stage !== 'Menunggu Persetujuan Pembimbing' &&
        ev.stage !== 'Menunggu Verifikasi Kemahasiswaan'
      ) {
        return false;
      }
      if (
        stageFilter === 'Ditolak' &&
        ev.stage !== 'Ditolak Pembimbing' &&
        ev.stage !== 'Ditolak Kemahasiswaan'
      ) {
        return false;
      }
      return true;
    });
  }, [myEvidences, catFilter, stageFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
          Riwayat Kegiatan
        </h1>
        <div className="inline-flex items-center gap-4 self-start rounded-full bg-white px-5 py-2 text-[13px] shadow-[0_4px_18px_-6px_rgba(23,50,77,0.08)] sm:self-auto">
          <span>
            Sanksos:{' '}
            <strong className="font-mono font-semibold text-[#17324D] tabular-nums">
              {currentStudent.sanksosSelesai}j
            </strong>
          </span>
          <span className="h-3.5 w-px bg-[#E2E8F0]" />
          <span>
            Jamkar:{' '}
            <strong className="font-mono font-semibold text-[#168C8C] tabular-nums">
              {currentStudent.jamkarSelesai}j
            </strong>
          </span>
        </div>
      </div>

      <section className="space-y-4">
        <div className="delora-panel flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="inline-flex rounded-full bg-[#F5F8FC] p-1">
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

          <select
            value={stageFilter}
            onChange={(e) =>
              setStageFilter(
                e.target.value as 'Semua' | 'Terverifikasi' | 'Proses' | 'Ditolak'
              )
            }
            aria-label="Filter status riwayat"
            className="rounded-full bg-[#F5F8FC] px-4 py-2 text-[13px] font-medium text-[#1D2939] focus:bg-white focus:outline-none"
          >
            <option value="Semua">Semua Status</option>
            <option value="Terverifikasi">Terverifikasi</option>
            <option value="Proses">Dalam Proses</option>
            <option value="Ditolak">Ditolak</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="Belum ada riwayat"
            description="Ubah filter atau kirim bukti kegiatan baru."
            actionLabel="Kirim Bukti"
            onAction={() => setActiveMenu('bukti')}
          />
        ) : (
          <>
            <div className="space-y-3 md:hidden">
              {filtered.map((ev) => (
                <div key={ev.id} className="delora-row-card space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <CategoryLabel kategori={ev.kategori} />
                    <span className="rounded-full bg-[#EAF2FA] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#17324D] tabular-nums">
                      {ev.jumlahJam}j
                    </span>
                  </div>
                  <div className="text-[14px] font-semibold text-[#17324D]">{ev.judulKegiatan}</div>
                  <div className="text-[12px] text-[#667085] tabular-nums">
                    {ev.tanggalPelaksanaan} · {ev.lokasi}
                  </div>
                  <div className="pt-1">
                    <VerificationStageLabel stage={ev.stage as VerificationStage} />
                  </div>
                  {ev.alasanPenolakan && (
                    <div className="rounded-xl bg-[#FDF2F2] px-3 py-2 text-[12px] text-[#C44747]">
                      Alasan: {ev.alasanPenolakan}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="delora-scroll hidden overflow-x-auto md:block">
              <table className="w-full min-w-[740px] border-separate border-spacing-y-2.5 text-left">
                <thead>
                  <tr className="text-[12px] font-semibold text-[#667085]">
                    <th className="px-5 py-2">Kegiatan</th>
                    <th className="px-4 py-2">Kategori</th>
                    <th className="px-4 py-2">Tanggal</th>
                    <th className="px-4 py-2">Pembimbing</th>
                    <th className="px-4 py-2 text-right">Jam</th>
                    <th className="px-5 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="text-[14px]">
                  {filtered.map((ev) => (
                    <tr
                      key={ev.id}
                      className="bg-white shadow-[0_4px_18px_-6px_rgba(23,50,77,0.055)] transition-transform hover:-translate-y-0.5"
                    >
                      <td className="rounded-l-[18px] px-5 py-4">
                        <div className="font-semibold text-[#17324D]">{ev.judulKegiatan}</div>
                        <div className="text-[12px] text-[#667085]">{ev.lokasi}</div>
                        {ev.alasanPenolakan && (
                          <div className="mt-1 text-[12px] text-[#C44747]">
                            Alasan: {ev.alasanPenolakan}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <CategoryLabel kategori={ev.kategori} />
                      </td>
                      <td className="px-4 py-4 text-[13px] text-[#667085] tabular-nums">
                        {ev.tanggalPelaksanaan}
                      </td>
                      <td className="px-4 py-4 text-[13px] text-[#1D2939]">
                        {ev.pembimbingNama}
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-[13px] font-semibold text-[#17324D] tabular-nums">
                        {ev.jumlahJam}j
                      </td>
                      <td className="rounded-r-[18px] px-5 py-4">
                        <VerificationStageLabel stage={ev.stage as VerificationStage} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
