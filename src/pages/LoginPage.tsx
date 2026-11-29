import React, {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, CalendarDays, Eye, EyeOff, Lock, Mail} from 'lucide-react';
import {useDelora} from '../context/DeloraContext';
import {DeloraLogoMark} from '../components/layout/AppShell';
import {DeloraMosaicBackdrop, DeloraMosaicStrip} from '../components/ui/DeloraMosaic';
import {UserRole} from '../types/delora';
import loginHeroImage from '../assets/images/login_campus_delora_1795662776543.jpg';

const TODAY_LABEL = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date());

const LOGIN_HERO_IMAGE = loginHeroImage;

const ROLE_PRESETS: Record<UserRole, {label: string; email: string}> = {
  mahasiswa: {
    label: 'Mahasiswa',
    email: '11S22014@delora.id',
  },
  pembimbing: {
    label: 'Pembimbing',
    email: 'ruth.tambunan@delora.id',
  },
  kemahasiswaan: {
    label: 'Kemahasiswaan',
    email: 'kemahasiswaan@delora.id',
  },
};

export function LoginPage() {
  const {login} = useDelora();
  const [selectedRole, setSelectedRole] = useState<UserRole>('mahasiswa');
  const [identifier, setIdentifier] = useState(ROLE_PRESETS.mahasiswa.email);
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRolePick = (nextRole: UserRole) => {
    setSelectedRole(nextRole);
    setIdentifier(ROLE_PRESETS[nextRole].email);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setError('Masukkan email/NIM dan kata sandi.');
      return;
    }
    login(selectedRole);
  };

  return (
    <div className="relative min-h-screen bg-[#17324D] lg:grid lg:grid-cols-12 lg:gap-6 lg:bg-[#F5F8FC] lg:p-6">
      {/* Mobile Full-Bleed Geometric Mosaic Frame (inspired by Bauhaus-Toba mosaic) */}
      <DeloraMosaicBackdrop className="lg:hidden" />

      {/* Left Framed Architectural Campus Showcase (Desktop) */}
      <div className="relative hidden overflow-hidden rounded-[32px] bg-[#17324D] lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:col-span-6">
        <img
          src={LOGIN_HERO_IMAGE}
          alt="Lingkungan Kampus Delora"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-85"
        />
        <div
          className="delora-contour absolute inset-0 bg-gradient-to-t from-[#17324D] via-[#17324D]/45 to-[#17324D]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between gap-3 p-9">
          <div className="flex items-center gap-3">
            <DeloraLogoMark light />
            <span className="font-display text-[20px] font-bold tracking-tight text-white">
              Delora
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-xs">
            <CalendarDays className="h-3.5 w-3.5 text-[#2DD4BF]" />
            <span>{TODAY_LABEL}</span>
          </span>
        </div>

        <div className="relative z-10 max-w-md p-9">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-medium text-white backdrop-blur-xs">
            Platform Layanan Kemahasiswaan
          </span>
          <h2 className="mt-4 text-[30px] font-semibold leading-[1.2] tracking-tight text-white">
            Satu ruang untuk kegiatan, jadwal, dan verifikasi.
          </h2>
          <p className="mt-3 text-[13px] text-white/75">
            Sanksos · Jamkar · Pembimbing · Kemahasiswaan
          </p>
        </div>

        <DeloraMosaicStrip className="relative z-10" />
      </div>

      {/* Mobile Top Floating Header & Logo Capsule over Mosaic + Desktop Form Column */}
      <div className="relative z-10 flex min-h-dvh flex-col justify-center gap-5 px-4 py-6 sm:px-6 lg:col-span-7 lg:min-h-0 lg:rounded-[32px] lg:bg-white lg:px-14 lg:py-8 lg:shadow-[0_12px_40px_-15px_rgba(23,50,77,0.08)] xl:col-span-6">
        {/* Mobile Floating Mosaic Header Bar */}
        <motion.div
          initial={{opacity: 0, y: -12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col items-center gap-2.5 lg:hidden"
        >
          {/* Centered Floating Logo Pill + Live Date over Mosaic */}
          <div className="flex flex-col items-center gap-2.5">
            <div className="flex items-center gap-3 rounded-full bg-white/95 px-6 py-2.5 shadow-[0_14px_34px_-10px_rgba(23,50,77,0.4)] backdrop-blur-md">
              <DeloraLogoMark size={36} />
              <div>
                <div className="font-display text-[19px] font-bold leading-none tracking-tight text-[#17324D]">
                  Delora
                </div>
                <div className="mt-0.5 text-[10px] font-medium text-[#667085]">
                  Layanan Kemahasiswaan
                </div>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#17324D]/80 px-3.5 py-1 text-[11px] font-medium text-white shadow-sm backdrop-blur-md">
              <CalendarDays className="h-3 w-3 text-[#2DD4BF]" />
              <span>{TODAY_LABEL}</span>
            </div>
          </div>
        </motion.div>

        {/* Floating Rounded White Form Card (Balanced Mosaic Framing on Mobile) */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.42, ease: [0.16, 1, 0.3, 1]}}
          className="mx-auto flex w-full max-w-[420px] flex-col rounded-[32px] bg-white px-6 py-7 shadow-[0_24px_60px_-14px_rgba(12,28,46,0.48)] sm:px-7 sm:py-8 lg:my-auto lg:max-w-[440px] lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none"
        >
          <div>
            <div className="hidden items-center gap-1.5 text-[12px] font-medium text-[#168C8C] lg:inline-flex">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>{TODAY_LABEL}</span>
            </div>
            <h1 className="text-[24px] font-semibold tracking-tight text-[#17324D] sm:text-[28px] lg:mt-1.5">
              Masuk ke Delora
            </h1>
            <p className="mt-1 text-[13px] text-[#667085] sm:text-[14px]">
              Pilih peran dan masuk dengan akun kampus.
            </p>

            {/* Animated Pill Segmented Role Picker (Proportional columns prevent overflow) */}
            <div
              className="mt-5 grid grid-cols-[1fr_1fr_1.28fr] gap-1 rounded-full bg-[#F5F8FC] p-1"
              role="tablist"
              aria-label="Pilih peran login"
            >
              {(['mahasiswa', 'pembimbing', 'kemahasiswaan'] as UserRole[]).map((r) => {
                const active = selectedRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleRolePick(r)}
                    className={`relative min-h-[42px] rounded-full px-1.5 py-2 text-[11px] font-medium transition-colors whitespace-nowrap sm:px-3 sm:text-[13px] ${
                      active ? 'text-white' : 'text-[#667085] hover:text-[#1D2939]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="login-role-pill"
                        transition={{type: 'spring', stiffness: 420, damping: 32}}
                        className="absolute inset-0 rounded-full bg-[#17324D] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{ROLE_PRESETS[r].label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="block text-[12px] font-medium text-[#667085]"
                >
                  Email Kampus atau NIM
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#667085]" />
                  <input
                    id="login-identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="nama@delora.id"
                    className="min-h-[48px] w-full rounded-2xl bg-[#F5F8FC] py-2.5 pr-4 pl-11 text-[14px] text-[#1D2939] transition-all focus:bg-white focus:ring-2 focus:ring-[#2563A6]/25 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-[12px] font-medium text-[#667085]"
                >
                  Kata Sandi
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#667085]" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Masukkan kata sandi"
                    className="min-h-[48px] w-full rounded-2xl bg-[#F5F8FC] py-2.5 pr-12 pl-11 text-[14px] text-[#1D2939] transition-all focus:bg-white focus:ring-2 focus:ring-[#2563A6]/25 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
                    className="absolute top-1/2 right-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#667085] hover:bg-white hover:text-[#1D2939]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && <p className="text-[13px] font-medium text-[#C44747]">{error}</p>}

              <motion.button
                type="submit"
                whileTap={{scale: 0.98}}
                className="mt-3 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#2563A6] px-4 py-2.5 text-[14px] font-semibold text-white shadow-[0_12px_26px_-8px_rgba(37,99,166,0.55)] transition-colors hover:bg-[#17324D]"
              >
                <span className="truncate">Masuk sebagai {ROLE_PRESETS[selectedRole].label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </motion.button>
            </form>
          </div>

          <div className="mt-6 border-t border-[#F1F5F9] pt-4 text-center text-[11px] text-[#667085] lg:border-t-0 lg:pt-2 lg:text-left">
            Delora
          </div>
        </motion.div>
      </div>
    </div>
  );
}
