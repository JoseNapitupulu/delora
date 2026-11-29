import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  BarChart3,
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  FolderKanban,
  History,
  Home,
  LogOut,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import {useDelora} from '../../context/DeloraContext';
import {UserRole} from '../../types/delora';
import deloraLogo from '../../assets/images/Ikon_Jam_Pasir_Abstrak_Biru_Teal_17d8a924.png';
import {DeloraMosaicOrnament} from '../ui/DeloraMosaic';

interface NavItem {
  id: string;
  label: string;
  mobileLabel?: string;
  icon: React.ComponentType<{className?: string}>;
  badge?: number;
}

const ROLE_LABELS: Record<
  UserRole,
  {title: string; name: string; sub: string; email: string; initials: string}
> = {
  mahasiswa: {
    title: 'Mahasiswa',
    name: 'Yohanes Situmorang',
    sub: '11S22014 · S1 Informatika',
    email: '11S22014@delora.id',
    initials: 'YS',
  },
  pembimbing: {
    title: 'Pembimbing Kegiatan',
    name: 'Ruth Tambunan, S.Kom., M.T.',
    sub: 'Dosen Pembimbing',
    email: 'ruth.tambunan@delora.id',
    initials: 'RT',
  },
  kemahasiswaan: {
    title: 'Kemahasiswaan',
    name: 'Hendra Simanjuntak',
    sub: 'Bagian Kemahasiswaan',
    email: 'kemahasiswaan@delora.id',
    initials: 'HS',
  },
};

const DELORA_LOGO_SRC = deloraLogo.src;

export function DeloraLogoMark({
  light = false,
  size = 34,
}: {
  light?: boolean;
  size?: number;
}) {
  return (
    <span
      style={{width: size, height: size}}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[28%] bg-[#0B2340] shadow-xs ${
        light ? 'ring-1 ring-white/25' : 'ring-1 ring-[#17324D]/10'
      }`}
    >
      <img
        src={DELORA_LOGO_SRC}
        alt="Logo Delora"
        referrerPolicy="no-referrer"
        className="h-full w-full scale-[1.24] object-cover select-none"
      />
    </span>
  );
}

const pageSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction === 0 ? 0 : direction > 0 ? 28 : -28,
    y: direction === 0 ? 8 : 0,
  }),
  center: {
    opacity: 1,
    x: 0,
    y: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction === 0 ? 0 : direction > 0 ? -24 : 24,
    y: direction === 0 ? -4 : 0,
  }),
};

export function AppShell({children}: {children: React.ReactNode}) {
  const {role, setRole, activeMenu, setActiveMenu, evidences, logout} = useDelora();
  const [accountSheetOpen, setAccountSheetOpen] = useState(false);
  const [isCompactHeader, setIsCompactHeader] = useState(false);
  const [navDirection, setNavDirection] = useState(0);

  const mainScrollRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{x: number; y: number; time: number; blocked: boolean} | null>(null);

  useEffect(() => {
    mainScrollRef.current?.scrollTo({top: 0});
    setIsCompactHeader(false);
  }, [activeMenu, role]);

  const pendingAdvisorCount = evidences.filter(
    (e) => e.stage === 'Menunggu Persetujuan Pembimbing'
  ).length;

  const pendingAdminCount = evidences.filter(
    (e) => e.stage === 'Menunggu Verifikasi Kemahasiswaan'
  ).length;

  const navByRole: Record<UserRole, NavItem[]> = {
    mahasiswa: [
      {id: 'beranda', label: 'Beranda', mobileLabel: 'Beranda', icon: Home},
      {id: 'kegiatan', label: 'Kegiatan', mobileLabel: 'Kegiatan', icon: CalendarDays},
      {id: 'jadwal', label: 'Jadwal', mobileLabel: 'Jadwal', icon: FolderKanban},
      {id: 'penugasan', label: 'Penugasan', mobileLabel: 'Tugas', icon: ClipboardList},
      {id: 'bukti', label: 'Bukti Kegiatan', mobileLabel: 'Bukti', icon: FileCheck2},
      {id: 'riwayat', label: 'Riwayat', mobileLabel: 'Riwayat', icon: History},
    ],
    pembimbing: [
      {id: 'beranda', label: 'Beranda', mobileLabel: 'Beranda', icon: Home},
      {id: 'daftar-kegiatan', label: 'Daftar Kegiatan', mobileLabel: 'Kegiatan', icon: CalendarDays},
      {
        id: 'review-bukti',
        label: 'Review Bukti',
        mobileLabel: 'Review',
        icon: ClipboardCheck,
        badge: pendingAdvisorCount || undefined,
      },
      {id: 'riwayat-persetujuan', label: 'Riwayat Persetujuan', mobileLabel: 'Riwayat', icon: History},
    ],
    kemahasiswaan: [
      {id: 'beranda', label: 'Beranda', mobileLabel: 'Beranda', icon: Home},
      {id: 'kelola-kegiatan', label: 'Kelola Kegiatan', mobileLabel: 'Kegiatan', icon: CalendarDays},
      {id: 'penugasan-mahasiswa', label: 'Penugasan Mahasiswa', mobileLabel: 'Tugas', icon: ClipboardList},
      {id: 'data-mahasiswa', label: 'Data Mahasiswa', mobileLabel: 'Mahasiswa', icon: Users},
      {
        id: 'verifikasi',
        label: 'Verifikasi',
        mobileLabel: 'Verifikasi',
        icon: ShieldCheck,
        badge: pendingAdminCount || undefined,
      },
      {id: 'rekapitulasi', label: 'Rekapitulasi', mobileLabel: 'Rekap', icon: BarChart3},
    ],
  };

  // Strict non-redundant separation on mobile:
  // Top bar hosts Riwayat/Rekap + Pengaturan Akun; Bottom navbar hosts core primary workspaces only.
  const topUtilityNavId =
    role === 'mahasiswa'
      ? 'riwayat'
      : role === 'pembimbing'
        ? 'riwayat-persetujuan'
        : 'rekapitulasi';
  const topUtilityLabel = role === 'kemahasiswaan' ? 'Rekap' : 'Riwayat';
  const TopUtilityIcon = role === 'kemahasiswaan' ? BarChart3 : History;

  const navItems = navByRole[role];
  const mobileBottomTabs = navItems.filter((item) => item.id !== topUtilityNavId);

  const currentNavIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeMenu)
  );
  const currentProfile = ROLE_LABELS[role];
  const currentMenuLabel = navItems[currentNavIndex]?.label ?? 'Beranda';
  const isTopUtilityActive = activeMenu === topUtilityNavId;

  const handleSelectNav = (id: string) => {
    const nextIdx = navItems.findIndex((item) => item.id === id);
    if (nextIdx !== -1 && nextIdx !== currentNavIndex) {
      setNavDirection(nextIdx > currentNavIndex ? 1 : -1);
    } else {
      setNavDirection(0);
    }
    setActiveMenu(id);
    setAccountSheetOpen(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (window.innerWidth >= 1024 || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    const isInsideHorizontalScroll = Boolean(
      target?.closest('[data-no-page-swipe="true"], .delora-scroll, input, textarea, select')
    );
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
      blocked: isInsideHorizontalScroll,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.blocked || e.changedTouches.length !== 1) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    const dt = Date.now() - start.time;

    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 650) {
      if (dx < 0 && currentNavIndex < navItems.length - 1) {
        setNavDirection(1);
        setActiveMenu(navItems[currentNavIndex + 1].id);
      } else if (dx > 0 && currentNavIndex > 0) {
        setNavDirection(-1);
        setActiveMenu(navItems[currentNavIndex - 1].id);
      }
    }
  };

  const sidebarContent = (
    <div className="delora-contour flex h-full flex-col justify-between overflow-y-auto rounded-[26px] bg-[#17324D] text-white">
      <div>
        <div className="flex items-center gap-3 px-5 pt-6 pb-5">
          <DeloraLogoMark light />
          <div className="min-w-0">
            <div className="font-display text-[18px] font-bold tracking-tight text-white">
              Delora
            </div>
            <div className="truncate text-[11px] text-white/65">Layanan Kemahasiswaan</div>
          </div>
        </div>

        <div className="px-5 pt-1 pb-2">
          <div className="text-[11px] font-medium text-white/50">{currentProfile.title}</div>
        </div>

        <nav className="space-y-1 px-3" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`group flex min-h-[44px] w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-[14px] transition-all duration-150 active:scale-[0.98] ${
                  isActive
                    ? 'bg-white font-semibold text-[#17324D] shadow-sm'
                    : 'font-medium text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive ? 'text-[#2563A6]' : 'text-white/65 group-hover:text-white'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`ml-2 inline-flex min-w-[22px] shrink-0 items-center justify-center rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                      isActive ? 'bg-[#17324D] text-white' : 'bg-[#168C8C] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-2.5 backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setAccountSheetOpen(true)}
            className="flex min-w-0 flex-1 items-center gap-3 text-left"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#168C8C] text-[12px] font-semibold text-white">
              {currentProfile.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-white">
                {currentProfile.name}
              </div>
              <div className="truncate text-[11px] text-white/65">{currentProfile.sub}</div>
            </div>
          </button>
          <button
            type="button"
            onClick={logout}
            title="Keluar ke halaman login"
            aria-label="Keluar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white/70 transition-colors hover:bg-white/15 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 flex h-dvh w-full flex-col overflow-hidden bg-[#F5F8FC] text-[#1D2939] lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden h-full w-[276px] shrink-0 p-3 pr-0 lg:block">
        {sidebarContent}
      </aside>

      {/* Main Column: Scrollable Viewport with Flexible Sticky Top Bar + Rigid Bottom Navbar */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {/* Scroll Container: Top Bar is Sticky & Flexes smoothly inside here so it's always visible yet adaptive */}
        <div
          ref={mainScrollRef}
          onScroll={(e) => setIsCompactHeader(e.currentTarget.scrollTop > 16)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="delora-scroll min-h-0 flex-1 overflow-y-auto overscroll-y-contain"
        >
          {/* Flexible Top Bar — Non-redundant: Title/Brand + Riwayat/Rekap + Pengaturan Akun */}
          <div
            className={`sticky top-0 z-30 transition-all duration-200 ${
              isCompactHeader ? 'px-3 pt-2 sm:px-5 lg:px-8' : 'px-0 pt-0'
            }`}
          >
            <header
              className={`flex items-center justify-between gap-2 transition-all duration-200 ${
                isCompactHeader
                  ? 'h-[48px] rounded-full bg-white/92 px-3.5 shadow-[0_10px_28px_-10px_rgba(23,50,77,0.18)] backdrop-blur-md sm:px-5 lg:h-[54px]'
                  : 'h-[54px] bg-white/95 px-4 shadow-[0_2px_12px_-4px_rgba(23,50,77,0.07)] backdrop-blur-md sm:px-6 lg:h-16 lg:px-8'
              }`}
            >
              {/* Left: Brand Identity + Active Section */}
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="lg:hidden">
                  <DeloraLogoMark size={isCompactHeader ? 28 : 32} />
                </div>
                <div className="flex min-w-0 items-center gap-2 text-[13px]">
                  <span className="hidden font-medium text-[#667085] lg:inline">
                    {currentProfile.title}
                  </span>
                  <span className="hidden text-[#CBD5E1] lg:inline">/</span>
                  <span className="truncate font-display text-[15px] font-semibold text-[#17324D] lg:text-[14px]">
                    {currentMenuLabel}
                  </span>
                </div>
              </div>

              {/* Right: Non-Redundant Utilities (Riwayat/Rekap + Pengaturan Akun) */}
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {/* Desktop Role Switcher */}
                <div className="hidden items-center gap-1 rounded-full bg-[#F5F8FC] p-1 lg:flex">
                  {(
                    [
                      {id: 'mahasiswa', label: 'Mahasiswa'},
                      {id: 'pembimbing', label: 'Pembimbing'},
                      {id: 'kemahasiswaan', label: 'Kemahasiswaan'},
                    ] as {id: UserRole; label: string}[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRole(item.id)}
                      className={`rounded-full px-3 py-1 text-[12px] font-medium transition-all whitespace-nowrap ${
                        role === item.id
                          ? 'bg-[#17324D] text-white'
                          : 'text-[#667085] hover:text-[#1D2939]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* History / Recap Shortcut (Only items NOT in bottom navbar) */}
                <motion.button
                  type="button"
                  whileTap={{scale: 0.94}}
                  onClick={() => handleSelectNav(topUtilityNavId)}
                  aria-label={topUtilityLabel}
                  className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors whitespace-nowrap lg:hidden ${
                    isTopUtilityActive
                      ? 'bg-[#17324D] text-white'
                      : 'bg-[#F5F8FC] text-[#17324D] hover:bg-[#EAF2FA]'
                  }`}
                >
                  <TopUtilityIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{topUtilityLabel}</span>
                </motion.button>

                {/* Pengaturan Akun Button */}
                <motion.button
                  type="button"
                  whileTap={{scale: 0.94}}
                  onClick={() => setAccountSheetOpen(true)}
                  aria-label="Pengaturan Akun"
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full bg-[#EAF2FA] py-1 pr-2.5 pl-1.5 text-[12px] font-semibold text-[#17324D] transition-colors hover:bg-[#DCE9F7] whitespace-nowrap"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#17324D] text-[10px] font-bold text-white">
                    {currentProfile.initials}
                  </span>
                  <span className="hidden sm:inline">Akun</span>
                  <UserCog className="h-3.5 w-3.5 text-[#2563A6] sm:hidden" />
                </motion.button>
              </div>
            </header>
          </div>

          <main className="mx-auto w-full max-w-[1180px] px-4 pt-4 pb-6 sm:px-6 lg:px-8 lg:pt-5 lg:pb-10">
            <AnimatePresence mode="wait" custom={navDirection}>
              <motion.div
                key={`${role}-${activeMenu}`}
                custom={navDirection}
                variants={pageSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* Permanently Pinned Mobile Bottom Navbar (Primary Workspaces Only — Zero Redundancy) */}
        <nav
          aria-label="Navigasi Utama Mobile"
          className="pb-safe z-20 shrink-0 bg-white/95 shadow-[0_-10px_30px_-12px_rgba(23,50,77,0.14)] backdrop-blur-md lg:hidden"
        >
          {/* Continuous Active Progress Hairline Following Swipe */}
          <div className="h-[2px] w-full bg-[#F1F5F9]">
            <motion.div
              animate={{
                scaleX: (currentNavIndex + 1) / Math.max(1, navItems.length),
              }}
              transition={{type: 'spring', stiffness: 380, damping: 34}}
              className="h-full w-full origin-left bg-[#2563A6]"
            />
          </div>

          <div
            className={`grid h-[58px] items-center px-1.5 ${
              mobileBottomTabs.length === 3
                ? 'grid-cols-3'
                : mobileBottomTabs.length === 4
                  ? 'grid-cols-4'
                  : 'grid-cols-5'
            }`}
          >
            {mobileBottomTabs.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{scale: 0.92}}
                  onClick={() => handleSelectNav(item.id)}
                  className="relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-center"
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-bottom-tab-pill"
                      transition={{type: 'spring', stiffness: 450, damping: 34}}
                      className="absolute inset-x-1 inset-y-1 rounded-2xl bg-[#EAF2FA]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-center">
                    <Icon
                      className={`h-[18px] w-[18px] transition-colors ${
                        isActive ? 'text-[#2563A6]' : 'text-[#667085]'
                      }`}
                    />
                    {item.badge !== undefined && (
                      <span className="absolute -top-1.5 -right-2.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C44747] px-1 text-[9px] font-bold text-white tabular-nums">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span
                    className={`relative z-10 max-w-full truncate whitespace-nowrap text-[10px] leading-tight tracking-tight ${
                      isActive ? 'font-semibold text-[#17324D]' : 'font-medium text-[#667085]'
                    }`}
                  >
                    {item.mobileLabel ?? item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Pengaturan Akun Bottom Sheet / Dialog */}
      <AnimatePresence>
        {accountSheetOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#17324D]/45 backdrop-blur-xs sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Pengaturan Akun"
            onClick={() => setAccountSheetOpen(false)}
          >
            <motion.div
              initial={{y: 48, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 48, opacity: 0}}
              transition={{type: 'spring', stiffness: 380, damping: 32}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-t-[28px] bg-white pb-8 shadow-[0_24px_60px_-15px_rgba(23,50,77,0.3)] sm:rounded-[24px] sm:pb-6"
            >
              {/* Navy Mosaic Header */}
              <div className="delora-contour relative overflow-hidden bg-[#17324D] px-6 pt-3 pb-5 text-white">
                <DeloraMosaicOrnament className="absolute -top-2 -right-2 h-28 w-28 opacity-85" />
                <div className="relative z-10 mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/30 sm:hidden" />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#168C8C] text-[14px] font-bold text-white">
                      {currentProfile.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-[#7CC4FA]">
                        Pengaturan Akun · {currentProfile.title}
                      </div>
                      <h2 className="truncate text-[16px] font-semibold text-white">
                        {currentProfile.name}
                      </h2>
                      <p className="truncate text-[12px] text-white/75">{currentProfile.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAccountSheetOpen(false)}
                    aria-label="Tutup pengaturan akun"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-4 px-6 pt-5">
                {/* Role Switcher */}
                <div>
                  <div className="text-[12px] font-semibold text-[#667085]">
                    Beralih Peran Pengguna
                  </div>
                  <div className="mt-2 space-y-2">
                    {(['mahasiswa', 'pembimbing', 'kemahasiswaan'] as UserRole[]).map((r) => {
                      const info = ROLE_LABELS[r];
                      const active = role === r;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setRole(r);
                            setAccountSheetOpen(false);
                          }}
                          className={`flex min-h-[48px] w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? 'bg-[#EAF2FA] text-[#17324D]'
                              : 'bg-[#F5F8FC] text-[#1D2939] hover:bg-[#EAF2FA]/60'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold ${
                                active
                                  ? 'bg-[#17324D] text-white'
                                  : 'bg-white text-[#17324D] shadow-xs'
                              }`}
                            >
                              {info.initials}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-[13px] font-semibold">{info.title}</div>
                              <div className="truncate text-[11px] text-[#667085]">{info.name}</div>
                            </div>
                          </div>
                          {active && (
                            <span className="ml-2 shrink-0 text-[11px] font-semibold text-[#2563A6]">
                              Aktif
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Shortcut to Riwayat / Rekapitulasi */}
                <button
                  type="button"
                  onClick={() => handleSelectNav(topUtilityNavId)}
                  className="flex min-h-[46px] w-full items-center justify-between rounded-2xl bg-[#F5F8FC] px-4 py-2.5 text-[13px] font-semibold text-[#17324D] hover:bg-[#EAF2FA]"
                >
                  <span className="flex items-center gap-2.5">
                    <TopUtilityIcon className="h-4 w-4 text-[#2563A6]" />
                    <span>
                      Buka {role === 'kemahasiswaan' ? 'Rekapitulasi Jam' : 'Riwayat Aktivitas'}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#667085]" />
                </button>

                {/* Logout */}
                <button
                  type="button"
                  onClick={() => {
                    setAccountSheetOpen(false);
                    logout();
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FDF2F2] px-4 py-2.5 text-[13px] font-semibold text-[#C44747] hover:bg-[#FCE3E3]"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Keluar dari Akun</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
