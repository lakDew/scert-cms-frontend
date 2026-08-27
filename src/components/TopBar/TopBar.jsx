import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import LanguageIcon from '@mui/icons-material/Language';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import PhoneIcon from '@mui/icons-material/Phone';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

export default function TopBar({ language, onLanguageChange, mode, onToggleTheme }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();

  // In Light mode: Use base primary.dark (#1e293b)
  // In Dark mode: Use white (#ffffff) for contrast against dark background
  const baseColor = isDark ? '#ffffff' : theme.palette.primary.dark;
  const secondaryTextColor = isDark ? 'rgba(255, 255, 255, 0.75)' : theme.palette.text.secondary;

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: { xs: 2, md: 4 },
        py: 0.8,
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        transition: 'background-color 0.2s, color 0.2s',
      }}
    >
      {/* Left: Logo + Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            bgcolor: isDark ? '#ffffff' : 'primary.dark',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isDark ? '#1e293b' : '#ffffff',
            fontWeight: 700,
            fontSize: '0.7rem',
            textAlign: 'center',
            lineHeight: 1.1,
            border: '2px solid',
            borderColor: 'secondary.main',
          }}
        >
          SCERT<br />CG
        </Box>
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: baseColor,
              lineHeight: 1.2,
              fontSize: { xs: '0.75rem', md: '0.95rem' },
            }}
          >
            SCERT Chhattisgarh
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: secondaryTextColor,
              fontSize: { xs: '0.6rem', md: '0.72rem' },
              display: 'block',
            }}
          >
            राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद, छत्तीसगढ़
          </Typography>
        </Box>
      </Box>

      {/* Right: Controls */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 1.5 } }}>
        {/* Call Us */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 0.5,
            color: secondaryTextColor,
            mr: 1,
          }}
        >
          <PhoneIcon sx={{ fontSize: 16 }} />
          <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
            Call Us
          </Typography>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: 'none', md: 'block' }, mx: 0.5 }}
        />

        {/* Language Toggle */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <LanguageIcon sx={{ fontSize: 18, color: secondaryTextColor }} />
          <Button
            size="small"
            onClick={() => onLanguageChange('en')}
            sx={{
              minWidth: 'auto',
              px: 1,
              py: 0.2,
              fontSize: '0.78rem',
              fontWeight: 600,
              color: language === 'en' ? (isDark ? '#1e293b' : '#ffffff') : secondaryTextColor,
              bgcolor: language === 'en' ? baseColor : 'transparent',
              borderRadius: 1,
              '&:hover': {
                bgcolor: language === 'en' ? baseColor : (isDark ? 'rgba(255,255,255,0.1)' : 'action.hover'),
              },
            }}
          >
            English
          </Button>
          <Button
            size="small"
            onClick={() => onLanguageChange('hi')}
            sx={{
              minWidth: 'auto',
              px: 1,
              py: 0.2,
              fontSize: '0.78rem',
              fontWeight: 600,
              fontFamily: '"Noto Sans Devanagari", sans-serif',
              color: language === 'hi' ? (isDark ? '#1e293b' : '#ffffff') : secondaryTextColor,
              bgcolor: language === 'hi' ? baseColor : 'transparent',
              borderRadius: 1,
              '&:hover': {
                bgcolor: language === 'hi' ? baseColor : (isDark ? 'rgba(255,255,255,0.1)' : 'action.hover'),
              },
            }}
          >
            हिन्दी
          </Button>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: 'none', md: 'block' }, mx: 0.5 }}
        />

        {/* Font Size Controls */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.3 }}>
          <IconButton size="small" sx={{ fontSize: '0.75rem', color: secondaryTextColor }}>
            A⁻
          </IconButton>
          <IconButton
            size="small"
            sx={{
              fontSize: '0.85rem',
              color: isDark ? '#1e293b' : '#ffffff',
              bgcolor: baseColor,
              width: 26,
              height: 26,
              '&:hover': { opacity: 0.9 },
            }}
          >
            A
          </IconButton>
          <IconButton size="small" sx={{ fontSize: '0.95rem', color: secondaryTextColor }}>
            A⁺
          </IconButton>
        </Box>

        {/* Dark/Light Mode Toggle */}
        <IconButton
          size="small"
          onClick={onToggleTheme}
          sx={{
            display: { xs: 'none', md: 'flex' },
            color: secondaryTextColor,
            bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'transparent',
            '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.18)' : 'action.hover' },
          }}
        >
          {isDark ? (
            <LightModeOutlinedIcon sx={{ fontSize: 20, color: '#ffffff' }} />
          ) : (
            <DarkModeOutlinedIcon sx={{ fontSize: 20 }} />
          )}
        </IconButton>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: 'none', md: 'block' }, mx: 0.5 }}
        />

        {/* Login / Register */}
        <Button
          variant="outlined"
          size="small"
          onClick={() => navigate('/login')}
          sx={{
            borderColor: baseColor,
            color: baseColor,
            fontSize: '0.78rem',
            fontWeight: 600,
            px: 2,
            '&:hover': {
              bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(30,41,59,0.06)',
              borderColor: baseColor,
            },
          }}
        >
          {language === 'hi' ? 'लॉगिन' : 'Login'}
        </Button>
        <Button
          variant="contained"
          size="small"
          sx={{
            fontSize: '0.78rem',
            fontWeight: 600,
            px: 2,
            bgcolor: baseColor,
            color: isDark ? '#1e293b' : '#ffffff',
            boxShadow: 'none',
            '&:hover': {
              bgcolor: baseColor,
              opacity: 0.9,
              boxShadow: 'none',
            },
          }}
        >
          {language === 'hi' ? 'रजिस्टर' : 'Register'}
        </Button>
      </Box>
    </Box>
  );
}
