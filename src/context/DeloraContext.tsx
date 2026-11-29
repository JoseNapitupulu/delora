import React, {createContext, useContext, useMemo, useState} from 'react';
import {
  CURRENT_STUDENT_ID,
  INITIAL_ACTIVITIES,
  INITIAL_ASSIGNMENTS,
  INITIAL_EVIDENCES,
  INITIAL_REGISTERED_ACTIVITY_IDS,
  INITIAL_SCHEDULE_BLOCKS,
  INITIAL_STUDENTS,
} from '../data/initialData';
import {
  ActivitySession,
  AssignmentItem,
  AssignmentStatus,
  CampusActivity,
  EvidenceSubmission,
  ObligationCategory,
  ScheduleBlock,
  StudentRecord,
  ToastMessage,
  UserRole,
} from '../types/delora';

interface DeloraContextValue {
  isAuthenticated: boolean;
  login: (selectedRole: UserRole) => void;
  logout: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
  students: StudentRecord[];
  currentStudent: StudentRecord;
  activities: CampusActivity[];
  registeredActivityIds: string[];
  assignments: AssignmentItem[];
  evidences: EvidenceSubmission[];
  scheduleBlocks: ScheduleBlock[];
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  // Student actions
  registerActivity: (activityId: string) => void;
  unregisterActivity: (activityId: string) => void;
  resolveScheduleConflict: (scheduleBlockId: string, alternatif: ActivitySession) => void;
  toggleFreeSlot: (hari: ScheduleBlock['hari'], jam: number) => void;
  updateAssignmentStatus: (assignmentId: string, status: AssignmentStatus) => void;
  submitEvidence: (payload: {
    kegiatanId?: string;
    penugasanId?: string;
    judulKegiatan: string;
    kategori: ObligationCategory;
    tanggalPelaksanaan: string;
    lokasi: string;
    jumlahJam: number;
    catatanMahasiswa: string;
    fotoUrl: string;
  }) => void;

  // Advisor actions
  advisorApproveEvidence: (evidenceId: string, catatan?: string) => void;
  advisorRejectEvidence: (evidenceId: string, alasan: string) => void;

  // Kemahasiswaan actions
  adminVerifyEvidence: (evidenceId: string, catatan?: string) => void;
  adminRejectEvidence: (evidenceId: string, alasan: string) => void;
  adminCreateActivity: (
    payload: Omit<CampusActivity, 'id' | 'kapasitasTerisi' | 'status' | 'pembimbingId'>
  ) => void;
  adminToggleActivityStatus: (activityId: string) => void;
  adminCreateAssignment: (payload: {
    mahasiswaId: string;
    judul: string;
    kategori: ObligationCategory;
    jumlahJam: number;
    tenggat: string;
    lokasi: string;
    deskripsi: string;
  }) => void;
}

const DeloraContext = createContext<DeloraContextValue | undefined>(undefined);

const DEFAULT_MENUS: Record<UserRole, string> = {
  mahasiswa: 'beranda',
  pembimbing: 'beranda',
  kemahasiswaan: 'beranda',
};

export function DeloraProvider({children}: {children: React.ReactNode}) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [role, setRoleState] = useState<UserRole>('mahasiswa');
  const [activeMenu, setActiveMenu] = useState<string>('beranda');
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [activities, setActivities] = useState<CampusActivity[]>(INITIAL_ACTIVITIES);
  const [registeredActivityIds, setRegisteredActivityIds] = useState<string[]>(
    INITIAL_REGISTERED_ACTIVITY_IDS
  );
  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [evidences, setEvidences] = useState<EvidenceSubmission[]>(INITIAL_EVIDENCES);
  const [scheduleBlocks, setScheduleBlocks] = useState<ScheduleBlock[]>(INITIAL_SCHEDULE_BLOCKS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, {...toast, id}]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const setRole = (nextRole: UserRole) => {
    setRoleState(nextRole);
    setActiveMenu(DEFAULT_MENUS[nextRole]);
  };

  const login = (selectedRole: UserRole) => {
    setRoleState(selectedRole);
    setActiveMenu(DEFAULT_MENUS[selectedRole]);
    setIsAuthenticated(true);
    const label =
      selectedRole === 'mahasiswa'
        ? 'Mahasiswa'
        : selectedRole === 'pembimbing'
          ? 'Pembimbing Kegiatan'
          : 'Kemahasiswaan';
    pushToast({
      tipe: 'berhasil',
      judul: 'Berhasil masuk',
      pesan: `Masuk ke Delora sebagai ${label}.`,
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const currentStudent = useMemo(
    () => students.find((s) => s.id === CURRENT_STUDENT_ID) ?? students[0],
    [students]
  );

  const registerActivity = (activityId: string) => {
    const target = activities.find((a) => a.id === activityId);
    if (!target) return;
    if (registeredActivityIds.includes(activityId)) {
      pushToast({
        tipe: 'info',
        judul: 'Sudah terdaftar',
        pesan: `Anda sudah terdaftar pada "${target.nama}".`,
      });
      return;
    }
    if (target.kapasitasTerisi >= target.kapasitasTotal || target.status === 'Penuh') {
      pushToast({
        tipe: 'peringatan',
        judul: 'Kuota kegiatan penuh',
        pesan: 'Silakan pilih kegiatan lain yang masih memiliki kapasitas tersedia.',
      });
      return;
    }

    setRegisteredActivityIds((prev) => [...prev, activityId]);
    setActivities((prev) =>
      prev.map((a) => {
        if (a.id !== activityId) return a;
        const nextTerisi = a.kapasitasTerisi + 1;
        return {
          ...a,
          kapasitasTerisi: nextTerisi,
          status: nextTerisi >= a.kapasitasTotal ? 'Penuh' : a.status,
        };
      })
    );

    const startHour = parseInt(target.jamMulai.split(':')[0], 10);
    const endHour = parseInt(target.jamSelesai.split(':')[0], 10);
    const durasi = Math.max(1, endHour - startHour);

    setScheduleBlocks((prev) => [
      ...prev,
      {
        id: `sch-${activityId}-${Date.now()}`,
        hari: target.hari,
        jamMulai: startHour,
        durasi,
        judul: target.nama,
        lokasi: target.lokasi,
        tipe: 'kegiatan',
        kategori: target.kategori,
        kegiatanId: target.id,
        sesiAlternatif: target.sesiAlternatif?.[0],
      },
    ]);

    pushToast({
      tipe: 'berhasil',
      judul: 'Pendaftaran kegiatan berhasil',
      pesan: `Anda terdaftar pada "${target.nama}" (${target.jumlahJam} jam ${target.kategori}).`,
    });
  };

  const unregisterActivity = (activityId: string) => {
    const target = activities.find((a) => a.id === activityId);
    if (!target) return;

    setRegisteredActivityIds((prev) => prev.filter((id) => id !== activityId));
    setActivities((prev) =>
      prev.map((a) => {
        if (a.id !== activityId) return a;
        const nextTerisi = Math.max(0, a.kapasitasTerisi - 1);
        return {
          ...a,
          kapasitasTerisi: nextTerisi,
          status: a.status === 'Penuh' && nextTerisi < a.kapasitasTotal ? 'Tersedia' : a.status,
        };
      })
    );
    setScheduleBlocks((prev) => prev.filter((b) => b.kegiatanId !== activityId));

    pushToast({
      tipe: 'info',
      judul: 'Pendaftaran dibatalkan',
      pesan: `Keikutsertaan Anda pada "${target.nama}" telah dibatalkan.`,
    });
  };

  const resolveScheduleConflict = (scheduleBlockId: string, alternatif: ActivitySession) => {
    const startHour = parseInt(alternatif.jamMulai.split(':')[0], 10);
    const endHour = parseInt(alternatif.jamSelesai.split(':')[0], 10);
    const durasi = Math.max(1, endHour - startHour);

    setScheduleBlocks((prev) =>
      prev.map((block) =>
        block.id === scheduleBlockId
          ? {
              ...block,
              hari: alternatif.hari,
              jamMulai: startHour,
              durasi,
              lokasi: alternatif.lokasi,
              sesiAlternatif: undefined,
            }
          : block
      )
    );

    const targetBlock = scheduleBlocks.find((b) => b.id === scheduleBlockId);
    if (targetBlock?.kegiatanId) {
      setActivities((prev) =>
        prev.map((a) =>
          a.id === targetBlock.kegiatanId
            ? {
                ...a,
                hari: alternatif.hari,
                tanggal: alternatif.tanggal,
                jamMulai: alternatif.jamMulai,
                jamSelesai: alternatif.jamSelesai,
                lokasi: alternatif.lokasi,
              }
            : a
        )
      );
    }

    pushToast({
      tipe: 'berhasil',
      judul: 'Jadwal kegiatan diperbarui',
      pesan: `Sesi dipindahkan ke ${alternatif.hari}, ${alternatif.jamMulai}–${alternatif.jamSelesai}. Bentrokan terselesaikan.`,
    });
  };

  const toggleFreeSlot = (hari: ScheduleBlock['hari'], jam: number) => {
    setScheduleBlocks((prev) => {
      const existingFree = prev.find(
        (b) => b.tipe === 'luang' && b.hari === hari && jam >= b.jamMulai && jam < b.jamMulai + b.durasi
      );
      if (existingFree) {
        if (existingFree.durasi === 1) {
          return prev.filter((b) => b.id !== existingFree.id);
        }
        // Split or shrink block
        const updated: ScheduleBlock[] = [];
        for (const b of prev) {
          if (b.id !== existingFree.id) {
            updated.push(b);
          } else {
            if (jam > b.jamMulai) {
              updated.push({...b, id: `${b.id}-a`, durasi: jam - b.jamMulai});
            }
            if (jam + 1 < b.jamMulai + b.durasi) {
              updated.push({
                ...b,
                id: `${b.id}-b`,
                jamMulai: jam + 1,
                durasi: b.jamMulai + b.durasi - (jam + 1),
              });
            }
          }
        }
        return updated;
      }

      // Prevent adding free slot on top of a lecture
      const hasClass = prev.some(
        (b) => b.tipe === 'kuliah' && b.hari === hari && jam >= b.jamMulai && jam < b.jamMulai + b.durasi
      );
      if (hasClass) return prev;

      return [
        ...prev,
        {
          id: `sch-l-${hari}-${jam}-${Date.now()}`,
          hari,
          jamMulai: jam,
          durasi: 1,
          judul: 'Waktu Kosong Tersedia',
          lokasi: 'Tersedia untuk kegiatan',
          tipe: 'luang',
        },
      ];
    });
  };

  const updateAssignmentStatus = (assignmentId: string, status: AssignmentStatus) => {
    setAssignments((prev) => prev.map((a) => (a.id === assignmentId ? {...a, status} : a)));
  };

  const submitEvidence = (payload: {
    kegiatanId?: string;
    penugasanId?: string;
    judulKegiatan: string;
    kategori: ObligationCategory;
    tanggalPelaksanaan: string;
    lokasi: string;
    jumlahJam: number;
    catatanMahasiswa: string;
    fotoUrl: string;
  }) => {
    const newItem: EvidenceSubmission = {
      id: `bkt-${Date.now()}`,
      kegiatanId: payload.kegiatanId,
      penugasanId: payload.penugasanId,
      judulKegiatan: payload.judulKegiatan,
      kategori: payload.kategori,
      mahasiswaId: currentStudent.id,
      mahasiswaNama: currentStudent.nama,
      mahasiswaNim: currentStudent.nim,
      mahasiswaProdi: currentStudent.prodi,
      pembimbingNama: 'Ruth Tambunan, S.Kom., M.T.',
      tanggalPelaksanaan: payload.tanggalPelaksanaan,
      lokasi: payload.lokasi,
      jumlahJam: payload.jumlahJam,
      catatanMahasiswa: payload.catatanMahasiswa,
      fotoUrl: payload.fotoUrl,
      dikirimPada: 'Baru saja',
      stage: 'Menunggu Persetujuan Pembimbing',
      diperbaruiPada: 'Baru saja',
    };

    setEvidences((prev) => [newItem, ...prev]);

    if (payload.penugasanId) {
      setAssignments((prev) =>
        prev.map((a) =>
          a.id === payload.penugasanId ? {...a, status: 'Menunggu Verifikasi'} : a
        )
      );
    }

    pushToast({
      tipe: 'berhasil',
      judul: 'Bukti kegiatan berhasil dikirim',
      pesan: 'Pengajuan Anda diteruskan ke Pembimbing Kegiatan untuk ditinjau.',
    });
  };

  const advisorApproveEvidence = (evidenceId: string, catatan?: string) => {
    setEvidences((prev) =>
      prev.map((ev) =>
        ev.id === evidenceId
          ? {
              ...ev,
              stage: 'Menunggu Verifikasi Kemahasiswaan',
              catatanPembimbing:
                catatan?.trim() || 'Pelaksanaan kegiatan sesuai dan dokumentasi valid.',
              alasanPenolakan: undefined,
              diperbaruiPada: 'Baru saja',
            }
          : ev
      )
    );
    pushToast({
      tipe: 'berhasil',
      judul: 'Bukti disetujui Pembimbing',
      pesan: 'Pengajuan diteruskan ke Bagian Kemahasiswaan untuk verifikasi akhir.',
    });
  };

  const advisorRejectEvidence = (evidenceId: string, alasan: string) => {
    setEvidences((prev) =>
      prev.map((ev) =>
        ev.id === evidenceId
          ? {
              ...ev,
              stage: 'Ditolak Pembimbing',
              alasanPenolakan: alasan,
              diperbaruiPada: 'Baru saja',
            }
          : ev
      )
    );
    pushToast({
      tipe: 'peringatan',
      judul: 'Bukti ditolak',
      pesan: 'Mahasiswa akan menerima alasan penolakan untuk perbaikan.',
    });
  };

  const adminVerifyEvidence = (evidenceId: string, catatan?: string) => {
    const target = evidences.find((e) => e.id === evidenceId);
    if (!target || target.stage === 'Terverifikasi') return;

    setEvidences((prev) =>
      prev.map((ev) =>
        ev.id === evidenceId
          ? {
              ...ev,
              stage: 'Terverifikasi',
              catatanKemahasiswaan:
                catatan?.trim() || 'Terverifikasi resmi oleh Bagian Kemahasiswaan.',
              diperbaruiPada: 'Baru saja',
            }
          : ev
      )
    );

    setStudents((prev) =>
      prev.map((st) => {
        if (st.id !== target.mahasiswaId) return st;
        if (target.kategori === 'Sanksos') {
          return {
            ...st,
            sanksosSelesai: Math.min(st.sanksosTarget + 10, st.sanksosSelesai + target.jumlahJam),
          };
        }
        return {
          ...st,
          jamkarSelesai: Math.min(st.jamkarTarget + 10, st.jamkarSelesai + target.jumlahJam),
        };
      })
    );

    if (target.penugasanId) {
      setAssignments((prev) =>
        prev.map((a) => (a.id === target.penugasanId ? {...a, status: 'Selesai'} : a))
      );
    }

    pushToast({
      tipe: 'berhasil',
      judul: 'Verifikasi selesai & progres diperbarui',
      pesan: `+${target.jumlahJam} jam ${target.kategori} ditambahkan untuk ${target.mahasiswaNama}.`,
    });
  };

  const adminRejectEvidence = (evidenceId: string, alasan: string) => {
    setEvidences((prev) =>
      prev.map((ev) =>
        ev.id === evidenceId
          ? {
              ...ev,
              stage: 'Ditolak Kemahasiswaan',
              alasanPenolakan: alasan,
              diperbaruiPada: 'Baru saja',
            }
          : ev
      )
    );
    pushToast({
      tipe: 'peringatan',
      judul: 'Pengajuan bukti ditolak',
      pesan: 'Status bukti diperbarui menjadi Ditolak Kemahasiswaan.',
    });
  };

  const adminCreateActivity = (
    payload: Omit<CampusActivity, 'id' | 'kapasitasTerisi' | 'status' | 'pembimbingId'>
  ) => {
    const newActivity: CampusActivity = {
      ...payload,
      id: `keg-${Date.now()}`,
      kapasitasTerisi: 0,
      status: 'Tersedia',
      pembimbingId: 'pmb-1',
    };
    setActivities((prev) => [newActivity, ...prev]);
    pushToast({
      tipe: 'berhasil',
      judul: 'Kegiatan baru diterbitkan',
      pesan: `"${payload.nama}" kini tampil di katalog Mahasiswa.`,
    });
  };

  const adminToggleActivityStatus = (activityId: string) => {
    setActivities((prev) =>
      prev.map((a) => {
        if (a.id !== activityId) return a;
        if (a.status === 'Ditutup') {
          return {
            ...a,
            status: a.kapasitasTerisi >= a.kapasitasTotal ? 'Penuh' : 'Tersedia',
          };
        }
        return {...a, status: 'Ditutup'};
      })
    );
    pushToast({
      tipe: 'info',
      judul: 'Status kegiatan diperbarui',
    });
  };

  const adminCreateAssignment = (payload: {
    mahasiswaId: string;
    judul: string;
    kategori: ObligationCategory;
    jumlahJam: number;
    tenggat: string;
    lokasi: string;
    deskripsi: string;
  }) => {
    const st = students.find((s) => s.id === payload.mahasiswaId);
    if (!st) return;

    const newAssignment: AssignmentItem = {
      id: `tgs-${Date.now()}`,
      judul: payload.judul,
      kategori: payload.kategori,
      deskripsi: payload.deskripsi,
      mahasiswaId: st.id,
      mahasiswaNama: st.nama,
      mahasiswaNim: st.nim,
      jumlahJam: payload.jumlahJam,
      tenggat: payload.tenggat,
      lokasi: payload.lokasi,
      pembimbingNama: 'Ruth Tambunan, S.Kom., M.T.',
      status: 'Belum Dimulai',
    };

    setAssignments((prev) => [newAssignment, ...prev]);
    pushToast({
      tipe: 'berhasil',
      judul: 'Penugasan mahasiswa dibuat',
      pesan: `Penugasan dikirim kepada ${st.nama} (${st.nim}).`,
    });
  };

  return (
    <DeloraContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        role,
        setRole,
        activeMenu,
        setActiveMenu,
        students,
        currentStudent,
        activities,
        registeredActivityIds,
        assignments,
        evidences,
        scheduleBlocks,
        toasts,
        pushToast,
        dismissToast,
        registerActivity,
        unregisterActivity,
        resolveScheduleConflict,
        toggleFreeSlot,
        updateAssignmentStatus,
        submitEvidence,
        advisorApproveEvidence,
        advisorRejectEvidence,
        adminVerifyEvidence,
        adminRejectEvidence,
        adminCreateActivity,
        adminToggleActivityStatus,
        adminCreateAssignment,
      }}
    >
      {children}
    </DeloraContext.Provider>
  );
}

export function useDelora() {
  const ctx = useContext(DeloraContext);
  if (!ctx) throw new Error('useDelora harus digunakan di dalam DeloraProvider');
  return ctx;
}
