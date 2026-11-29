import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Users, X} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {CampusActivity} from '../../types/delora';
import {ActivityStatusLabel, CategoryLabel} from '../../components/ui/StatusText';

export function AdvisorActivities() {
  const {activities, students} = useDelora();
  const [detail, setDetail] = useState<CampusActivity | null>(null);

  const myActivities = activities.filter((a) => a.pembimbingId === 'pmb-1');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
          Daftar Kegiatan Dibimbing
        </h1>
      </div>

      <section>
        <div className="space-y-3 md:hidden">
          {myActivities.map((act) => (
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
                  {act.jumlahJam}j · Peserta {act.kapasitasTerisi}/{act.kapasitasTotal}
                </span>
                <button
                  type="button"
                  onClick={() => setDetail(act)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F5F8FC] px-4 py-1.5 text-[12px] font-medium text-[#1D2939] hover:bg-[#EAF2FA]"
                >
                  <Users className="h-3.5 w-3.5 text-[#2563A6]" />
                  <span>Peserta</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="delora-scroll hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] border-separate border-spacing-y-2.5 text-left">
            <thead>
              <tr className="text-[12px] font-semibold text-[#667085]">
                <th className="px-5 py-2">Nama Kegiatan</th>
                <th className="px-4 py-2">Kategori</th>
                <th className="px-4 py-2">Jadwal & Lokasi</th>
                <th className="px-4 py-2 text-right">Jam</th>
                <th className="px-4 py-2 text-right">Peserta</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-5 py-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-[14px]">
              {myActivities.map((act) => (
                <tr
                  key={act.id}
                  className="bg-white shadow-[0_4px_18px_-6px_rgba(23,50,77,0.055)] transition-transform hover:-translate-y-0.5"
                >
                  <td className="rounded-l-[18px] px-5 py-4 font-semibold text-[#17324D]">
                    {act.nama}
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
                      onClick={() => setDetail(act)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F8FC] px-3.5 py-1.5 text-[12px] font-medium text-[#1D2939] hover:bg-[#EAF2FA] whitespace-nowrap"
                    >
                      <Users className="h-3.5 w-3.5 text-[#2563A6]" />
                      <span>Lihat Peserta</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AnimatePresence>
        {detail && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#17324D]/45 backdrop-blur-xs sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setDetail(null)}
          >
            <motion.div
              initial={{y: 48, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 48, opacity: 0}}
              transition={{type: 'spring', stiffness: 380, damping: 32}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-t-[28px] bg-white p-6 pb-8 shadow-[0_24px_60px_-15px_rgba(23,50,77,0.28)] sm:rounded-[24px] sm:pb-6"
            >
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#E2E8F0] sm:hidden" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CategoryLabel kategori={detail.kategori} />
                  <h2 className="mt-2 text-[18px] font-semibold text-[#17324D]">{detail.nama}</h2>
                  <p className="mt-1 text-[13px] text-[#667085]">
                    {detail.hari}, {detail.tanggal} · {detail.lokasi}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetail(null)}
                  aria-label="Tutup modal peserta"
                  className="rounded-full p-2 text-[#667085] hover:bg-[#F5F8FC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-2">
                {students.slice(0, 4).map((st) => (
                  <div
                    key={st.id}
                    className="flex items-center justify-between rounded-2xl bg-[#F5F8FC] px-4 py-3 text-[13px]"
                  >
                    <div>
                      <div className="font-semibold text-[#17324D]">{st.nama}</div>
                      <div className="text-[12px] text-[#667085]">
                        {st.nim} · {st.prodi}
                      </div>
                    </div>
                    <span className="rounded-full bg-[#EEF7F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#27865B]">
                      Terdaftar
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDetail(null)}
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
