export type UserRole = 'mahasiswa' | 'pembimbing' | 'kemahasiswaan';

export type ObligationCategory = 'Sanksos' | 'Jamkar';

export type ActivityStatus = 'Tersedia' | 'Penuh' | 'Selesai' | 'Ditutup';

export type VerificationStage =
  | 'Menunggu Persetujuan Pembimbing'
  | 'Menunggu Verifikasi Kemahasiswaan'
  | 'Terverifikasi'
  | 'Ditolak Pembimbing'
  | 'Ditolak Kemahasiswaan';

export type AssignmentStatus =
  | 'Belum Dimulai'
  | 'Sedang Berjalan'
  | 'Menunggu Verifikasi'
  | 'Selesai';

export interface StudentRecord {
  id: string;
  nim: string;
  nama: string;
  prodi: string;
  angkatan: number;
  sanksosSelesai: number;
  sanksosTarget: number;
  jamkarSelesai: number;
  jamkarTarget: number;
  email: string;
}

export interface ActivitySession {
  id: string;
  hari: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
  tanggal: string;
  jamMulai: string; // "08:00"
  jamSelesai: string; // "10:00"
  lokasi: string;
}

export interface CampusActivity {
  id: string;
  nama: string;
  kategori: ObligationCategory;
  deskripsi: string;
  tanggal: string; // e.g., "27 Nov 2026"
  hari: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
  jamMulai: string;
  jamSelesai: string;
  lokasi: string;
  jumlahJam: number;
  kapasitasTotal: number;
  kapasitasTerisi: number;
  pembimbingId: string;
  pembimbingNama: string;
  status: ActivityStatus;
  sesiAlternatif?: ActivitySession[];
}

export interface AssignmentItem {
  id: string;
  judul: string;
  kategori: ObligationCategory;
  deskripsi: string;
  mahasiswaId: string;
  mahasiswaNama: string;
  mahasiswaNim: string;
  jumlahJam: number;
  tenggat: string;
  lokasi: string;
  pembimbingNama: string;
  status: AssignmentStatus;
}

export interface EvidenceSubmission {
  id: string;
  kegiatanId?: string;
  penugasanId?: string;
  judulKegiatan: string;
  kategori: ObligationCategory;
  mahasiswaId: string;
  mahasiswaNama: string;
  mahasiswaNim: string;
  mahasiswaProdi: string;
  pembimbingNama: string;
  tanggalPelaksanaan: string;
  lokasi: string;
  jumlahJam: number;
  catatanMahasiswa: string;
  fotoUrl: string;
  dikirimPada: string;
  stage: VerificationStage;
  catatanPembimbing?: string;
  catatanKemahasiswaan?: string;
  alasanPenolakan?: string;
  diperbaruiPada: string;
}

export interface ScheduleBlock {
  id: string;
  hari: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
  jamMulai: number; // hour integer e.g., 8
  durasi: number; // hours e.g., 2
  judul: string;
  lokasi: string;
  tipe: 'kuliah' | 'kegiatan' | 'luang';
  kategori?: ObligationCategory;
  kegiatanId?: string;
  sesiAlternatif?: ActivitySession;
}

export interface ToastMessage {
  id: string;
  tipe: 'berhasil' | 'info' | 'peringatan' | 'kesalahan';
  judul: string;
  pesan?: string;
}
