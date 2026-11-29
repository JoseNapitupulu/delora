import {MotionConfig} from 'motion/react';
import {DeloraProvider, useDelora} from './context/DeloraContext';
import {AppShell} from './components/layout/AppShell';
import {ToastContainer} from './components/ui/ToastContainer';
import {SahalaTeamBadge} from './components/ui/SahalaTeamBadge';
import {LoginPage} from './pages/LoginPage';

import {StudentDashboard} from './pages/student/StudentDashboard';
import {StudentActivities} from './pages/student/StudentActivities';
import {StudentSchedule} from './pages/student/StudentSchedule';
import {StudentAssignments} from './pages/student/StudentAssignments';
import {StudentEvidence} from './pages/student/StudentEvidence';
import {StudentHistory} from './pages/student/StudentHistory';

import {AdvisorDashboard} from './pages/advisor/AdvisorDashboard';
import {AdvisorActivities} from './pages/advisor/AdvisorActivities';
import {AdvisorReview} from './pages/advisor/AdvisorReview';
import {AdvisorHistory} from './pages/advisor/AdvisorHistory';

import {AdminDashboard} from './pages/admin/AdminDashboard';
import {AdminActivities} from './pages/admin/AdminActivities';
import {AdminAssignments} from './pages/admin/AdminAssignments';
import {AdminStudents} from './pages/admin/AdminStudents';
import {AdminVerification} from './pages/admin/AdminVerification';
import {AdminRecap} from './pages/admin/AdminRecap';

function DeloraRouter() {
  const {isAuthenticated, role, activeMenu} = useDelora();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const content = (() => {
    if (role === 'mahasiswa') {
      switch (activeMenu) {
        case 'kegiatan':
          return <StudentActivities />;
        case 'jadwal':
          return <StudentSchedule />;
        case 'penugasan':
          return <StudentAssignments />;
        case 'bukti':
          return <StudentEvidence />;
        case 'riwayat':
          return <StudentHistory />;
        default:
          return <StudentDashboard />;
      }
    }

    if (role === 'pembimbing') {
      switch (activeMenu) {
        case 'daftar-kegiatan':
          return <AdvisorActivities />;
        case 'review-bukti':
          return <AdvisorReview />;
        case 'riwayat-persetujuan':
          return <AdvisorHistory />;
        default:
          return <AdvisorDashboard />;
      }
    }

    switch (activeMenu) {
      case 'kelola-kegiatan':
        return <AdminActivities />;
      case 'penugasan-mahasiswa':
        return <AdminAssignments />;
      case 'data-mahasiswa':
        return <AdminStudents />;
      case 'verifikasi':
        return <AdminVerification />;
      case 'rekapitulasi':
        return <AdminRecap />;
      default:
        return <AdminDashboard />;
    }
  })();

  return <AppShell>{content}</AppShell>;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <DeloraProvider>
        <DeloraRouter />
        <ToastContainer />
        <SahalaTeamBadge />
      </DeloraProvider>
    </MotionConfig>
  );
}
