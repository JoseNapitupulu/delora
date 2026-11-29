'use client';

import {MotionConfig} from 'motion/react';
import {DeloraProvider, useDelora} from './context/DeloraContext';
import {AppShell} from './components/layout/AppShell';
import {ToastContainer} from './components/ui/ToastContainer';
import {SahalaTeamBadge} from './components/ui/SahalaTeamBadge';
import {LoginPage} from './screens/LoginPage';

import {StudentDashboard} from './screens/student/StudentDashboard';
import {StudentActivities} from './screens/student/StudentActivities';
import {StudentSchedule} from './screens/student/StudentSchedule';
import {StudentAssignments} from './screens/student/StudentAssignments';
import {StudentEvidence} from './screens/student/StudentEvidence';
import {StudentHistory} from './screens/student/StudentHistory';

import {AdvisorDashboard} from './screens/advisor/AdvisorDashboard';
import {AdvisorActivities} from './screens/advisor/AdvisorActivities';
import {AdvisorReview} from './screens/advisor/AdvisorReview';
import {AdvisorHistory} from './screens/advisor/AdvisorHistory';

import {AdminDashboard} from './screens/admin/AdminDashboard';
import {AdminActivities} from './screens/admin/AdminActivities';
import {AdminAssignments} from './screens/admin/AdminAssignments';
import {AdminStudents} from './screens/admin/AdminStudents';
import {AdminVerification} from './screens/admin/AdminVerification';
import {AdminRecap} from './screens/admin/AdminRecap';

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
