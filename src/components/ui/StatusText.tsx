import {CheckCircle2, Clock, ShieldAlert, XCircle} from 'lucide-react';
import {
  ActivityStatus,
  AssignmentStatus,
  ObligationCategory,
  VerificationStage,
} from '../../types/delora';

export function CategoryLabel({kategori}: {kategori: ObligationCategory}) {
  const isSanksos = kategori === 'Sanksos';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide whitespace-nowrap ${
        isSanksos
          ? 'bg-[#EAF2FA] text-[#17324D]'
          : 'bg-[#E6F5F5] text-[#168C8C]'
      }`}
    >
      {kategori}
    </span>
  );
}

export function VerificationStageLabel({stage}: {stage: VerificationStage}) {
  switch (stage) {
    case 'Terverifikasi':
      return (
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#EEF7F2] px-3 py-1 text-[12px] font-medium text-[#27865B] whitespace-nowrap">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Terverifikasi</span>
        </span>
      );
    case 'Menunggu Verifikasi Kemahasiswaan':
      return (
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#EAF2FA] px-3 py-1 text-[12px] font-medium text-[#2563A6] whitespace-nowrap">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Menunggu Verifikasi Kemahasiswaan</span>
        </span>
      );
    case 'Menunggu Persetujuan Pembimbing':
      return (
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#FEF6E7] px-3 py-1 text-[12px] font-medium text-[#C58A28] whitespace-nowrap">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Menunggu Persetujuan Pembimbing</span>
        </span>
      );
    case 'Ditolak Pembimbing':
    case 'Ditolak Kemahasiswaan':
      return (
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[#FDF2F2] px-3 py-1 text-[12px] font-medium text-[#C44747] whitespace-nowrap">
          <XCircle className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{stage}</span>
        </span>
      );
  }
}

export function AssignmentStatusLabel({status}: {status: AssignmentStatus}) {
  switch (status) {
    case 'Selesai':
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#27865B] whitespace-nowrap">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          Selesai
        </span>
      );
    case 'Menunggu Verifikasi':
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#C58A28] whitespace-nowrap">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          Menunggu Verifikasi
        </span>
      );
    case 'Sedang Berjalan':
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2563A6] whitespace-nowrap">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          Sedang Berjalan
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#667085] whitespace-nowrap">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
          Belum Dimulai
        </span>
      );
  }
}

export function ActivityStatusLabel({
  status,
  terdaftar,
}: {
  status: ActivityStatus;
  terdaftar?: boolean;
}) {
  if (terdaftar) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#168C8C] whitespace-nowrap">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        Terdaftar
      </span>
    );
  }
  switch (status) {
    case 'Tersedia':
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#27865B] whitespace-nowrap">
          Tersedia
        </span>
      );
    case 'Penuh':
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#C58A28] whitespace-nowrap">
          Penuh
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#667085] whitespace-nowrap">
          {status}
        </span>
      );
  }
}
