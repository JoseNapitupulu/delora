import {Download} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';

export function AdminRecap() {
  const {students, evidences, pushToast} = useDelora();

  const totalSanksosDone = students.reduce((a, s) => a + s.sanksosSelesai, 0);
  const totalSanksosTarget = students.reduce((a, s) => a + s.sanksosTarget, 0);
  const totalJamkarDone = students.reduce((a, s) => a + s.jamkarSelesai, 0);
  const totalJamkarTarget = students.reduce((a, s) => a + s.jamkarTarget, 0);
  const verifiedSubmissions = evidences.filter((e) => e.stage === 'Terverifikasi');

  const prodiRows = Array.from(new Set(students.map((s) => s.prodi))).map((prodi) => {
    const group = students.filter((s) => s.prodi === prodi);
    const sDone = group.reduce((a, s) => a + s.sanksosSelesai, 0);
    const sTarget = group.reduce((a, s) => a + s.sanksosTarget, 0);
    const jDone = group.reduce((a, s) => a + s.jamkarSelesai, 0);
    const jTarget = group.reduce((a, s) => a + s.jamkarTarget, 0);
    const tuntasCount = group.filter(
      (s) => s.sanksosSelesai >= s.sanksosTarget && s.jamkarSelesai >= s.jamkarTarget
    ).length;

    return {
      prodi,
      jumlahMhs: group.length,
      tuntasCount,
      sDone,
      sTarget,
      jDone,
      jTarget,
    };
  });

  const handleDownloadCsv = () => {
    const header = [
      'NIM',
      'Nama Mahasiswa',
      'Program Studi',
      'Angkatan',
      'Sanksos Selesai (Jam)',
      'Sanksos Target (Jam)',
      'Jamkar Selesai (Jam)',
      'Jamkar Target (Jam)',
      'Status Ketuntasan',
    ].join(',');

    const rows = students.map((s) => {
      const status =
        s.sanksosSelesai >= s.sanksosTarget && s.jamkarSelesai >= s.jamkarTarget
          ? 'Tuntas'
          : 'Belum Tuntas';
      return [
        s.nim,
        `"${s.nama}"`,
        `"${s.prodi}"`,
        s.angkatan,
        s.sanksosSelesai,
        s.sanksosTarget,
        s.jamkarSelesai,
        s.jamkarTarget,
        status,
      ].join(',');
    });

    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rekapitulasi-kewajiban-delora.csv';
    link.click();
    URL.revokeObjectURL(url);

    pushToast({
      tipe: 'berhasil',
      judul: 'Laporan CSV diunduh',
      pesan: 'File rekapitulasi-kewajiban-delora.csv berhasil disimpan.',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
            Rekapitulasi Jam
          </h1>
        </div>
        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#17324D] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#10253A] whitespace-nowrap"
        >
          <Download className="h-4 w-4" />
          <span>Unduh Laporan CSV</span>
        </button>
      </div>

      {/* Ringkasan Angka Utama - Varied Hierarchy (1 Navy Highlight + 2 Soft Panels) */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="delora-contour rounded-[24px] bg-[#17324D] p-6 text-white shadow-[0_14px_34px_-14px_rgba(23,50,77,0.38)]">
          <div className="text-[13px] font-medium text-white/75">Total Sanksos Terverifikasi</div>
          <div className="mt-2 font-mono text-[28px] font-semibold text-white tabular-nums">
            {totalSanksosDone}{' '}
            <span className="text-[14px] font-normal text-white/65">
              / {totalSanksosTarget} jam
            </span>
          </div>
          <p className="mt-1.5 text-[12px] text-white/75">
            {Math.round((totalSanksosDone / Math.max(1, totalSanksosTarget)) * 100)}% dari total
            kewajiban Sanksos
          </p>
        </div>

        <div className="delora-panel p-6">
          <div className="text-[13px] font-medium text-[#667085]">Total Jamkar Terverifikasi</div>
          <div className="mt-2 font-mono text-[28px] font-semibold text-[#168C8C] tabular-nums">
            {totalJamkarDone}{' '}
            <span className="text-[14px] font-normal text-[#667085]">
              / {totalJamkarTarget} jam
            </span>
          </div>
          <p className="mt-1.5 text-[12px] text-[#667085]">
            {Math.round((totalJamkarDone / Math.max(1, totalJamkarTarget)) * 100)}% dari total
            kewajiban Jamkar
          </p>
        </div>

        <div className="delora-panel p-6">
          <div className="text-[13px] font-medium text-[#667085]">Bukti Sah Disetujui</div>
          <div className="mt-2 font-mono text-[28px] font-semibold text-[#27865B] tabular-nums">
            {verifiedSubmissions.length}{' '}
            <span className="text-[14px] font-normal text-[#667085]">berkas</span>
          </div>
          <p className="mt-1.5 text-[12px] text-[#667085]">
            Telah melewati verifikasi Pembimbing & Kemahasiswaan
          </p>
        </div>
      </section>

      {/* Tabel Rekapitulasi per Program Studi */}
      <section className="space-y-3">
        <h2 className="px-1 text-[18px] font-semibold text-[#17324D]">
          Rekapitulasi Berdasarkan Program Studi
        </h2>

        <div className="space-y-3 md:hidden">
          {prodiRows.map((row) => (
            <div key={row.prodi} className="delora-row-card space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[14px] font-semibold text-[#17324D]">{row.prodi}</div>
                <span className="rounded-full bg-[#EEF7F2] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#27865B] tabular-nums">
                  {row.tuntasCount}/{row.jumlahMhs} tuntas
                </span>
              </div>
              <div className="flex items-center justify-between font-mono text-[12px] tabular-nums">
                <span className="text-[#17324D]">
                  Sanksos: {row.sDone}/{row.sTarget}j
                </span>
                <span className="text-[#168C8C]">
                  Jamkar: {row.jDone}/{row.jTarget}j
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="delora-scroll hidden overflow-x-auto md:block">
          <table className="w-full min-w-[740px] border-separate border-spacing-y-2.5 text-left">
            <thead>
              <tr className="text-[12px] font-semibold text-[#667085]">
                <th className="px-5 py-2">Program Studi</th>
                <th className="px-4 py-2 text-right">Mahasiswa</th>
                <th className="px-4 py-2 text-right">Tuntas Penuh</th>
                <th className="px-4 py-2 text-right">Sanksos Terverifikasi</th>
                <th className="px-5 py-2 text-right">Jamkar Terverifikasi</th>
              </tr>
            </thead>
            <tbody className="text-[14px]">
              {prodiRows.map((row) => (
                <tr
                  key={row.prodi}
                  className="bg-white shadow-[0_4px_18px_-6px_rgba(23,50,77,0.055)] transition-transform hover:-translate-y-0.5"
                >
                  <td className="rounded-l-[18px] px-5 py-4 font-semibold text-[#17324D]">
                    {row.prodi}
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-[13px] tabular-nums">
                    {row.jumlahMhs}
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-[13px] font-semibold text-[#27865B] tabular-nums">
                    {row.tuntasCount} / {row.jumlahMhs}
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-[13px] text-[#17324D] tabular-nums">
                    {row.sDone} / {row.sTarget} jam
                  </td>
                  <td className="rounded-r-[18px] px-5 py-4 text-right font-mono text-[13px] text-[#168C8C] tabular-nums">
                    {row.jDone} / {row.jTarget} jam
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
