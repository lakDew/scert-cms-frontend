import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CampaignIcon from '@mui/icons-material/Campaign';
import { useTheme } from '@mui/material/styles';

const tickerItemsEn = [
  'SCERT Chhattisgarh invites applications for Teacher Training Program 2026-27.',
  'New textbooks for classes 1-8 under NEP 2020 framework are now available for download.',
  'NISHTHA 3.0 online training module launched — all teachers must complete by August 2026.',
  'State-level Science Exhibition registration deadline extended to 15th August 2026.',
  'Workshop on Competency-Based Education scheduled for 5th-7th August 2026 at SCERT Campus, Raipur.',
];

const tickerItemsHi = [
  'SCERT छत्तीसगढ़ शिक्षक प्रशिक्षण कार्यक्रम 2026-27 के लिए आवेदन आमंत्रित करता है।',
  'NEP 2020 ढांचे के तहत कक्षा 1-8 की नई पाठ्यपुस्तकें अब डाउनलोड के लिए उपलब्ध हैं।',
  'निष्ठा 3.0 ऑनलाइन प्रशिक्षण मॉड्यूल लॉन्च — सभी शिक्षकों को अगस्त 2026 तक पूरा करना होगा।',
  'राज्य स्तरीय विज्ञान प्रदर्शनी पंजीकरण की अंतिम तिथि 15 अगस्त 2026 तक बढ़ाई गई।',
  'दक्षता आधारित शिक्षा पर कार्यशाला 5-7 अगस्त 2026 को SCERT कैम्पस, रायपुर में आयोजित।',
];

export default function NewsTicker({ language }) {
  const items = language === 'hi' ? tickerItemsHi : tickerItemsEn;
  const joined = items.join('   •   ');
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        bgcolor: isDark ? '#0f172a' : '#ebf1f7',
        borderBottom: 2,
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#d2dfec',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        py: 0.6,
      }}
    >
      {/* Announcements Badge */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          bgcolor: isDark ? '#ffffff' : 'primary.dark',
          color: isDark ? '#1e293b' : '#ffffff',
          px: 1.5,
          py: 0.5,
          mr: 1,
          flexShrink: 0,
          borderRadius: '0 4px 4px 0',
          zIndex: 2,
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <CampaignIcon sx={{ fontSize: 16 }} />
        <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
          {language === 'hi' ? 'सूचनाएँ' : 'Announcements'}
        </Typography>
      </Box>

      {/* Scrolling text */}
      <Box sx={{ overflow: 'hidden', flex: 1, position: 'relative' }}>
        <Typography
          variant="body2"
          sx={{
            display: 'inline-block',
            whiteSpace: 'nowrap',
            color: isDark ? '#ffffff' : 'primary.dark',
            fontWeight: 600,
            fontSize: '0.82rem',
            animation: 'tickerScroll 35s linear infinite',
            '&:hover': { animationPlayState: 'paused' },
          }}
        >
          {joined}
        </Typography>
      </Box>
    </Box>
  );
}
