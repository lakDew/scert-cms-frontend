import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { useTheme } from '@mui/material/styles';
import PageHeader from '../../../components/PageHeader/PageHeader';

const archivesEn = [
  {
    year: '2025-26',
    items: [
      { title: 'Annual Report 2025-26 — SCERT Chhattisgarh', type: 'PDF', date: 'March 2026' },
      { title: 'Teacher Training Completion Summary — Session 2025-26', type: 'PDF', date: 'February 2026' },
      { title: 'D.El.Ed. Examination Results — 2025', type: 'PDF', date: 'January 2026' },
    ],
  },
  {
    year: '2024-25',
    items: [
      { title: 'Annual Report 2024-25 — SCERT Chhattisgarh', type: 'PDF', date: 'March 2025' },
      { title: 'NISHTHA 2.0 Implementation Report', type: 'PDF', date: 'December 2024' },
      { title: 'State Science Exhibition Report 2024', type: 'PDF', date: 'October 2024' },
    ],
  },
  {
    year: '2023-24',
    items: [
      { title: 'Annual Report 2023-24 — SCERT Chhattisgarh', type: 'PDF', date: 'March 2024' },
      { title: 'NEP 2020 Implementation Progress Report', type: 'PDF', date: 'January 2024' },
    ],
  },
];

const archivesHi = [
  {
    year: '2025-26',
    items: [
      { title: 'वार्षिक रिपोर्ट 2025-26 — SCERT छत्तीसगढ़', type: 'PDF', date: 'मार्च 2026' },
      { title: 'शिक्षक प्रशिक्षण पूर्णता सारांश — सत्र 2025-26', type: 'PDF', date: 'फरवरी 2026' },
      { title: 'D.El.Ed. परीक्षा परिणाम — 2025', type: 'PDF', date: 'जनवरी 2026' },
    ],
  },
  {
    year: '2024-25',
    items: [
      { title: 'वार्षिक रिपोर्ट 2024-25 — SCERT छत्तीसगढ़', type: 'PDF', date: 'मार्च 2025' },
      { title: 'निष्ठा 2.0 कार्यान्वयन रिपोर्ट', type: 'PDF', date: 'दिसंबर 2024' },
      { title: 'राज्य विज्ञान प्रदर्शनी रिपोर्ट 2024', type: 'PDF', date: 'अक्टूबर 2024' },
    ],
  },
  {
    year: '2023-24',
    items: [
      { title: 'वार्षिक रिपोर्ट 2023-24 — SCERT छत्तीसगढ़', type: 'PDF', date: 'मार्च 2024' },
      { title: 'NEP 2020 कार्यान्वयन प्रगति रिपोर्ट', type: 'PDF', date: 'जनवरी 2024' },
    ],
  },
];

export default function ArchivesPage() {
  const { language } = useOutletContext();
  const isHi = language === 'hi';
  const data = isHi ? archivesHi : archivesEn;
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '60vh' }}>
      <PageHeader title={isHi ? 'अभिलेखागार' : 'Archives'} />
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {data?.map?.((section, sIdx) => (
          <Box key={sIdx} sx={{ mb: 4 }}>
            {/* Year Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <FolderOpenIcon sx={{ color: 'secondary.main', fontSize: 26 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {isHi ? 'सत्र' : 'Session'} {section.year}
              </Typography>
            </Box>

            {/* Items */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {section.items?.map?.((item, idx) => (
                <Paper
                  key={idx}
                  elevation={isDark ? 0 : 1}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2,
                    p: 2,
                    borderRadius: 2,
                    border: 1,
                    borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      borderColor: 'primary.main',
                      boxShadow: isDark
                        ? '0 4px 16px rgba(0,0,0,0.4)'
                        : '0 4px 16px rgba(0,0,0,0.08)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                    <PictureAsPdfIcon sx={{ color: '#d32f2f', fontSize: 28, flexShrink: 0 }} />
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.92rem' }}>
                        {item.title}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                        <CalendarMonthIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {item.date}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Chip
                    label={item.type}
                    size="small"
                    sx={{
                      bgcolor: '#d32f2f',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '0.7rem',
                    }}
                  />
                </Paper>
              ))}
            </Box>
          </Box>
        ))}
      </Container>
    </Box>
  );
}
