import React, { useState, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import getTheme from './theme/theme';

import PublicRoute from './routes/PublicRoute';
import ProtectedRoute from './routes/ProtectedRoute';
import PublicLayout from './layouts/PublicLayout/PublicLayout';
import ProtectedLayout from './layouts/ProtectedLayout/ProtectedLayout';

// Pages
import HomePage from './pages/Public/Home/HomePage';
import AboutUsPage from './pages/Public/AboutUs/AboutUsPage';
import ContactUsPage from './pages/Public/ContactUs/ContactUsPage';
import NoticeBoardPage from './pages/Public/NoticeBoard/NoticeBoardPage';
import ArchivesPage from './pages/Public/Archives/ArchivesPage';
import DisclaimerPage from './pages/Public/Disclaimer/DisclaimerPage';
import DeadlinesPage from './pages/Public/Deadlines/DeadlinesPage';
import DownloadsPage from './pages/Public/Downloads/DownloadsPage';
import LoginPage from './pages/Public/Login/LoginPage';
import SuperAdminHomePage from './pages/Protected/SuperAdmin/SuperAdminHome/SuperAdminHomePage';
import SuperAdminEventManagementPage from './pages/Protected/SuperAdmin/EventManagement/EventManagementPage';
import UserManagementPage from './pages/Protected/SuperAdmin/UserManagement/UserManagementPage';
import AdminHomePage from './pages/Protected/Admin/AdminHome/AdminHomePage';
import AdminEventManagementPage from './pages/Protected/Admin/EventManagement/EventManagementPage';
import WebUserHomePage from './pages/Protected/WebUser/WebUserHome/WebUserHomePage';
import WebUserEventManagementPage from './pages/Protected/WebUser/EventManagement/EventManagementPage';

function App() {
  const [language, setLanguage] = useState('en');
  const [mode, setMode] = useState('light');

  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleTheme = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route
          element={<PublicRoute />}
        >
          <Route path="login" element={<LoginPage />} />
          <Route
            element={
              <PublicLayout
                language={language}
                onLanguageChange={setLanguage}
                mode={mode}
                onToggleTheme={toggleTheme}
              />
            }
          >
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutUsPage />} />
            <Route path="contact" element={<ContactUsPage />} />
            <Route path="notice-board" element={<NoticeBoardPage />} />
            <Route path="archives" element={<ArchivesPage />} />
            <Route path="disclaimer" element={<DisclaimerPage />} />
            <Route path="deadlines" element={<DeadlinesPage />} />
            <Route path="downloads" element={<DownloadsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route path="superadmin-home" element={<SuperAdminHomePage />} />
            <Route path="superadmin-home-event-management" element={<SuperAdminEventManagementPage />} />
            <Route path="superadmin-user-management" element={<UserManagementPage />} />
            <Route path="admin-home" element={<AdminHomePage />} />
            <Route path="admin-home-event-management" element={<AdminEventManagementPage />} />
            <Route path="web-user-home" element={<WebUserHomePage />} />
            <Route path="web-user-home-event-management" element={<WebUserEventManagementPage />} />
          </Route>
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
