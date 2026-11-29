import {CalendarDays, MapPin, PlayCircle, Upload} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {AssignmentStatusLabel, CategoryLabel} from '../../components/ui/StatusText';
import {EmptyState} from '../../components/ui/EmptyState';

export function StudentAssignments() {
  const {
    currentStudent,
    assignments,
    updateAssignmentStatus,
    setActiveMenu,
    pushToast,
  } = useDelora();

  const myAssignments = assignments.filter((a) => a.mahasiswaId === currentStudent.id);

  return (
    <div className="space-y-6">
      <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px]">
        Penugasan Mahasiswa
      </h1>

      {myAssignments.length === 0 ? (
        <EmptyState
          title="Belum ada penugasan"
          description="Penugasan khusus dari Kemahasiswaan akan muncul di sini."
          actionLabel="Lihat Kegiatan"
          onAction={() => setActiveMenu('kegiatan')}
        />
      ) : (
        <div className="space-y-3">
          {myAssignments.map((task) => (
            <div
              key={task.id}
              className="delora-row-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-6"
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <CategoryLabel kategori={task.kategori} />
                  <AssignmentStatusLabel status={task.status} />
                  <span className="rounded-full bg-[#EAF2FA] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#17324D] tabular-nums">
                    +{task.jumlahJam} jam
                  </span>
                </div>

                <h2 className="text-[16px] font-semibold text-[#17324D]">{task.judul}</h2>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#667085]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#2563A6]" />
                    {task.lokasi}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <CalendarDays className="h-3.5 w-3.5 text-[#168C8C]" />
                    Tenggat {task.tenggat}
                  </span>
                  <span>{task.pembimbingNama}</span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {task.status === 'Belum Dimulai' && (
                  <button
                    type="button"
                    onClick={() => {
                      updateAssignmentStatus(task.id, 'Sedang Berjalan');
                      pushToast({
                        tipe: 'info',
                        judul: 'Penugasan dimulai',
                      });
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F5F8FC] px-4 py-2 text-[13px] font-medium text-[#1D2939] hover:bg-[#EAF2FA] whitespace-nowrap"
                  >
                    <PlayCircle className="h-4 w-4 text-[#2563A6]" />
                    <span>Mulai</span>
                  </button>
                )}

                {(task.status === 'Belum Dimulai' || task.status === 'Sedang Berjalan') && (
                  <button
                    type="button"
                    onClick={() => setActiveMenu('bukti')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#2563A6] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1E528B] whitespace-nowrap"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Kirim Bukti</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
