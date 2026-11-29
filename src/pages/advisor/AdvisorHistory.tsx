import {useDelora} from '../../context/DeloraContext';
import {CategoryLabel, VerificationStageLabel} from '../../components/ui/StatusText';
import {EmptyState} from '../../components/ui/EmptyState';

export function AdvisorHistory() {
  const {evidences} = useDelora();

  const reviewed = evidences.filter(
    (e) => e.stage !== 'Menunggu Persetujuan Pembimbing'
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
          Riwayat Persetujuan
        </h1>
      </div>

      {reviewed.length === 0 ? (
        <EmptyState
          title="Belum ada riwayat persetujuan"
          description="Bukti kegiatan yang telah Anda tinjau akan tercatat di sini."
        />
      ) : (
        <section>
          <div className="space-y-3 md:hidden">
            {reviewed.map((ev) => (
              <div key={ev.id} className="delora-row-card space-y-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <CategoryLabel kategori={ev.kategori} />
                  <span className="rounded-full bg-[#EAF2FA] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#17324D] tabular-nums">
                    {ev.jumlahJam}j
                  </span>
                </div>
                <div className="text-[14px] font-semibold text-[#17324D]">{ev.judulKegiatan}</div>
                <div className="text-[12px] text-[#667085]">
                  {ev.mahasiswaNama} ({ev.mahasiswaNim}) · {ev.tanggalPelaksanaan}
                </div>
                <div className="pt-1">
                  <VerificationStageLabel stage={ev.stage} />
                </div>
                {(ev.alasanPenolakan || ev.catatanPembimbing) && (
                  <p
                    className={`rounded-xl px-3 py-2 text-[12px] ${
                      ev.alasanPenolakan
                        ? 'bg-[#FDF2F2] text-[#C44747]'
                        : 'bg-[#F5F8FC] text-[#667085]'
                    }`}
                  >
                    {ev.alasanPenolakan ?? ev.catatanPembimbing}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="delora-scroll hidden overflow-x-auto md:block">
            <table className="w-full min-w-[780px] border-separate border-spacing-y-2.5 text-left">
              <thead>
                <tr className="text-[12px] font-semibold text-[#667085]">
                  <th className="px-5 py-2">Mahasiswa</th>
                  <th className="px-4 py-2">Kegiatan</th>
                  <th className="px-4 py-2">Kategori</th>
                  <th className="px-4 py-2 text-right">Jam</th>
                  <th className="px-4 py-2">Status Terkini</th>
                  <th className="px-5 py-2">Catatan / Alasan</th>
                </tr>
              </thead>
              <tbody className="text-[14px]">
                {reviewed.map((ev) => (
                  <tr
                    key={ev.id}
                    className="bg-white shadow-[0_4px_18px_-6px_rgba(23,50,77,0.055)] transition-transform hover:-translate-y-0.5"
                  >
                    <td className="rounded-l-[18px] px-5 py-4">
                      <div className="font-semibold text-[#17324D]">{ev.mahasiswaNama}</div>
                      <div className="font-mono text-[12px] text-[#667085]">{ev.mahasiswaNim}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-medium text-[#1D2939]">{ev.judulKegiatan}</div>
                      <div className="text-[12px] text-[#667085] tabular-nums">
                        {ev.tanggalPelaksanaan}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <CategoryLabel kategori={ev.kategori} />
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-[13px] font-semibold text-[#17324D] tabular-nums">
                      {ev.jumlahJam} jam
                    </td>
                    <td className="px-4 py-4">
                      <VerificationStageLabel stage={ev.stage} />
                    </td>
                    <td className="rounded-r-[18px] px-5 py-4 text-[13px] text-[#667085]">
                      {ev.alasanPenolakan ? (
                        <span className="text-[#C44747]">{ev.alasanPenolakan}</span>
                      ) : (
                        ev.catatanPembimbing ?? '-'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
