import React from 'react';
import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import TopBar from '../../components/TopBar/TopBar';
import Navbar from '../../components/Navbar/Navbar';
import NewsTicker from '../../components/NewsTicker/NewsTicker';
import Footer from '../../components/Footer/Footer';

export default function PublicLayout({ language, onLanguageChange, mode, onToggleTheme }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          boxShadow: (theme) => theme.palette.mode === 'light'
            ? '0 4px 12px rgba(0,0,0,0.08)'
            : '0 4px 12px rgba(0,0,0,0.3)',
        }}
      >
        <TopBar language={language} onLanguageChange={onLanguageChange} mode={mode} onToggleTheme={onToggleTheme} />
        <Navbar language={language} />
        <NewsTicker language={language} />
      </Box>
      <Box sx={{ flex: 1 }}>
        <Outlet context={{ language }} />
      </Box>
      <Footer language={language} />
    </Box>
  );
}
