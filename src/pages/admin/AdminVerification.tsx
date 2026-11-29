import {useState} from 'react';
import {CheckCircle2, MapPin, User, XCircle} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {CategoryLabel, VerificationStageLabel} from '../../components/ui/StatusText';
import {VerificationTimeline} from '../../components/ui/VerificationTimeline';
import {ConfirmDialog} from '../../components/ui/ConfirmDialog';
import {EmptyState} from '../../components/ui/EmptyState';

export function AdminVerification() {
  const {evidences, adminVerifyEvidence, adminRejectEvidence, setActiveMenu} = useDelora();

  const queue = evidences.filter((e) => e.stage === 'Menunggu Verifikasi Kemahasiswaan');
  const [selectedId, setSelectedId] = useState<string>(queue[0]?.id ?? '');
  const [adminNote, setAdminNote] = useState('');
  const [confirmVerifyOpen, setConfirmVerifyOpen] = useState(false);
  const [confirmRejectOpen, setConfirmRejectOpen] = useState(false);

  const selected = queue.find((e) => e.id === selectedId) ?? queue[0] ?? null;

  const handleConfirmVerify = () => {
    if (!selected) return;
    adminVerifyEvidence(selected.id, adminNote);
    setAdminNote('');
    setConfirmVerifyOpen(false);
  };

  const handleConfirmReject = (reason?: string) => {
    if (!selected || !reason) return;
    adminRejectEvidence(selected.id, reason);
    setAdminNote('');
    setConfirmRejectOpen(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
          Verifikasi Kemahasiswaan
        </h1>
      </div>

      {queue.length === 0 ? (
        <EmptyState
          title="Seluruh antrean verifikasi telah selesai"
          description="Tidak ada bukti kegiatan yang menunggu verifikasi akhir Bagian Kemahasiswaan saat ini."
          actionLabel="Lihat Rekapitulasi Jam"
          onAction={() => setActiveMenu('rekapitulasi')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Daftar Antrean */}
          <aside className="space-y-3 lg:col-span-4">
            <div className="px-1 text-[13px] font-semibold text-[#17324D]">
              Siap Verifikasi ({queue.length})
            </div>
            <div
              data-no-page-swipe="true"
              className="delora-scroll flex gap-3 overflow-x-auto pb-1 lg:block lg:space-y-2.5 lg:overflow-visible lg:pb-0"
            >
              {queue.map((item) => {
                const isSelected = selected?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-[240px] shrink-0 rounded-[20px] p-4 text-left transition-all lg:w-full ${
                      isSelected
                        ? 'delora-contour bg-[#17324D] text-white shadow-[0_12px_28px_-10px_rgba(23,50,77,0.4)]'
                        : 'delora-row-card text-[#1D2939]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      {isSelected ? (
                        <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          {item.kategori}
                        </span>
                      ) : (
                        <CategoryLabel kategori={item.kategori} />
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[12px] font-semibold tabular-nums ${
                          isSelected
                            ? 'bg-white/15 text-white'
                            : 'bg-[#EAF2FA] text-[#17324D]'
                        }`}
                      >
                        +{item.jumlahJam}j
                      </span>
                    </div>
                    <div
                      className={`mt-2.5 truncate text-[14px] font-semibold ${
                        isSelected ? 'text-white' : 'text-[#17324D]'
                      }`}
                    >
                      {item.mahasiswaNama}
                    </div>
                    <div
                      className={`truncate text-[12px] ${
                        isSelected ? 'text-white/75' : 'text-[#667085]'
                      }`}
                    >
                      {item.mahasiswaNim} · {item.judulKegiatan}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Detail Panel Verifikasi */}
          {selected && (
            <section className="delora-panel p-5 sm:p-7 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <CategoryLabel kategori={selected.kategori} />
                    <span className="rounded-full bg-[#EAF2FA] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#17324D] tabular-nums">
                      +{selected.jumlahJam} jam {selected.kategori}
                    </span>
                  </div>
                  <h2 className="mt-2 text-[19px] font-semibold text-[#17324D]">
                    {selected.judulKegiatan}
                  </h2>
                </div>
                <VerificationStageLabel stage={selected.stage} />
              </div>

              <div className="rounded-2xl bg-[#F5F8FC]/85 px-4 py-4">
                <VerificationTimeline stage={selected.stage} compact />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <div className="overflow-hidden rounded-2xl bg-[#F5F8FC]">
                    <img
                      src={selected.fotoUrl}
                      alt={selected.judulKegiatan}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-[12px] text-[#667085]">
                    Diperiksa Pembimbing: {selected.pembimbingNama} · {selected.diperbaruiPada}
                  </p>
                </div>

                <div className="space-y-4 md:col-span-5">
                  <div className="space-y-2.5 rounded-2xl bg-[#F5F8FC] p-4 text-[13px]">
                    <div className="flex items-start gap-2.5">
                      <User className="mt-0.5 h-4 w-4 shrink-0 text-[#2563A6]" />
                      <div>
                        <div className="font-semibold text-[#17324D]">
                          {selected.mahasiswaNama}
                        </div>
                        <div className="text-[#667085]">
                          {selected.mahasiswaNim} · {selected.mahasiswaProdi}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#168C8C]" />
                      <div>
                        <div className="font-medium text-[#1D2939]">{selected.lokasi}</div>
                        <div className="text-[#667085] tabular-nums">
                          {selected.tanggalPelaksanaan}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] font-semibold text-[#667085]">
                      Catatan Mahasiswa
                    </div>
                    <p className="mt-1.5 rounded-2xl bg-[#F5F8FC] p-3.5 text-[13px] text-[#1D2939]">
                      {selected.catatanMahasiswa}
                    </p>
                  </div>

                  {selected.catatanPembimbing && (
                    <div>
                      <div className="text-[12px] font-semibold text-[#27865B]">
                        Persetujuan Pembimbing
                      </div>
                      <p className="mt-1.5 rounded-2xl bg-[#EEF7F2] p-3.5 text-[13px] text-[#1F6E4A]">
                        {selected.catatanPembimbing}
                      </p>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="admin-note"
                      className="block text-[12px] font-semibold text-[#667085]"
                    >
                      Catatan Verifikasi Kemahasiswaan (Opsional)
                    </label>
                    <textarea
                      id="admin-note"
                      rows={2}
                      value={adminNote}
                      onChange={(e) => setAdminNote(e.target.value)}
                      placeholder="Tambahkan catatan pengesahan jika diperlukan..."
                      className="mt-1.5 w-full rounded-2xl border border-transparent bg-[#F5F8FC] px-3.5 py-2.5 text-[13px] transition-colors focus:border-[#2563A6]/30 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setConfirmRejectOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#FDF2F2] px-5 py-2 text-[14px] font-semibold text-[#C44747] transition-colors hover:bg-[#FCE3E3] whitespace-nowrap"
                >
                  <XCircle className="h-4 w-4" />
                  <span>Tolak Pengajuan</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmVerifyOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#27865B] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1F6E4A] sm:px-6 sm:text-[14px] whitespace-nowrap"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span className="sm:hidden">Verifikasi Bukti</span>
                  <span className="hidden sm:inline">Verifikasi &amp; Perbarui Progres</span>
                </button>
              </div>
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmVerifyOpen}
        title="Sahkan Verifikasi Kemahasiswaan?"
        description={`Dengan menyetujui pengajuan ini, progres ${selected?.kategori} milik ${selected?.mahasiswaNama} akan langsung bertambah +${selected?.jumlahJam} jam.`}
        confirmLabel="Ya, Verifikasi Sekarang"
        variant="success"
        onConfirm={handleConfirmVerify}
        onCancel={() => setConfirmVerifyOpen(false)}
      />

      <ConfirmDialog
        open={confirmRejectOpen}
        title="Tolak Pengajuan pada Tahap Kemahasiswaan"
        description={`Tuliskan alasan penolakan untuk ${selected?.mahasiswaNama} agar tercatat pada riwayat verifikasi.`}
        confirmLabel="Konfirmasi Penolakan"
        variant="danger"
        requireReason
        reasonLabel="Alasan Penolakan"
        onConfirm={handleConfirmReject}
        onCancel={() => setConfirmRejectOpen(false)}
      />
    </div>
  );
}
