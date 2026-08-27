import { createTheme } from '@mui/material/styles';

const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: '#2b6cb0', // Medium blue
        light: '#63b3ed', // Lighter blue
        dark: '#1e293b',  // Slate-800 footer base color
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#d97706', // Warm amber
        light: '#f59e0b',
        dark: '#b45309',
        contrastText: '#ffffff',
      },
      background:
        mode === 'light'
          ? { default: '#f1f5f9', paper: '#ffffff' }
          : { default: '#0f172a', paper: '#1e293b' },
      text:
        mode === 'light'
          ? { primary: '#0f172a', secondary: '#475569' }
          : { primary: '#f8fafc', secondary: '#94a3b8' },
      success: { main: '#10b981' },
      info: { main: '#3b82f6' },
      divider: mode === 'light' ? '#cbd5e1' : '#334155',
    },
    typography: {
      fontFamily: '"Roboto", "Noto Sans Devanagari", sans-serif',
      h3: { fontWeight: 700, fontSize: '2rem' },
      h4: { fontWeight: 700, fontSize: '1.75rem' },
      h5: { fontWeight: 600, fontSize: '1.25rem' },
      h6: { fontWeight: 600, fontSize: '1.1rem' },
      body1: { fontSize: '0.95rem', lineHeight: 1.6 },
      body2: { fontSize: '0.85rem', lineHeight: 1.5 },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { textTransform: 'none', fontWeight: 600, borderRadius: 6 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
            boxShadow:
              theme.palette.mode === 'light'
                ? '0 2px 12px rgba(0,0,0,0.06)'
                : '0 2px 12px rgba(0,0,0,0.3)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow:
                theme.palette.mode === 'light'
                  ? '0 6px 24px rgba(0,0,0,0.1)'
                  : '0 6px 24px rgba(0,0,0,0.4)',
            },
          }),
        },
      },
      MuiAppBar: {
        styleOverrides: { root: { boxShadow: 'none' } },
      },
    },
  });

export default getTheme;

