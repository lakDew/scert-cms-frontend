import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Chip from '@mui/material/Chip';
import UpdateIcon from '@mui/icons-material/Update';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import { useTheme } from '@mui/material/styles';

const updatesData = [
  {
    day: '27',
    monthEn: 'JUL',
    monthHi: 'जुला',
    year: '2026',
    color: '#00796b',
    categoryEn: 'Circular',
    categoryHi: 'परिपत्र',
    typeEn: 'Official',
    typeHi: 'आधिकारिक',
    descEn: 'SCERT Chhattisgarh has issued revised guidelines for Continuous Comprehensive Evaluation (CCE) for primary classes...',
    descHi: 'SCERT छत्तीसगढ़ ने प्राथमिक कक्षाओं के लिए सतत व्यापक मूल्यांकन (CCE) के संशोधित दिशानिर्देश जारी किए...',
  },
  {
    day: '25',
    monthEn: 'JUL',
    monthHi: 'जुला',
    year: '2026',
    color: '#2e7d32',
    categoryEn: 'Training',
    categoryHi: 'प्रशिक्षण',
    typeEn: 'Program',
    typeHi: 'कार्यक्रम',
    descEn: 'Registration for NISHTHA 3.0 batch 4 is now open. All Block Resource Coordinators must complete registration by 10th August...',
    descHi: 'निष्ठा 3.0 बैच 4 के लिए पंजीकरण अब खुला है। सभी ब्लॉक संसाधन समन्वयकों को 10 अगस्त तक पंजीकरण पूरा करना होगा...',
  },
  {
    day: '22',
    monthEn: 'JUL',
    monthHi: 'जुला',
    year: '2026',
    color: '#6a1b9a',
    categoryEn: 'Notification',
    categoryHi: 'अधिसूचना',
    typeEn: 'Exam',
    typeHi: 'परीक्षा',
    descEn: 'D.El.Ed. entrance examination 2026 admit cards are available for download. Candidates can access them through the portal...',
    descHi: 'D.El.Ed. प्रवेश परीक्षा 2026 के प्रवेश पत्र डाउनलोड के लिए उपलब्ध हैं। उम्मीदवार पोर्टल से प्राप्त कर सकते हैं...',
  },
  {
    day: '20',
    monthEn: 'JUL',
    monthHi: 'जुला',
    year: '2026',
    color: '#e65100',
    categoryEn: 'Event',
    categoryHi: 'आयोजन',
    typeEn: 'Workshop',
    typeHi: 'कार्यशाला',
    descEn: 'State-level Science Exhibition 2026 — District-level selections have been completed. Selected projects will proceed to state...',
    descHi: 'राज्य स्तरीय विज्ञान प्रदर्शनी 2026 — जिला स्तरीय चयन पूर्ण। चयनित परियोजनाएं राज्य स्तर पर आगे बढ़ेंगी...',
  },
];

export default function LatestUpdates({ language }) {
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.paper', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 1 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              bgcolor: isDark ? 'rgba(43,108,176,0.15)' : 'rgba(43,108,176,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <UpdateIcon sx={{ color: 'primary.main', fontSize: 24 }} />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {isHi ? 'नवीनतम अपडेट' : 'Latest Updates'}
          </Typography>
        </Box>
        <Typography
          variant="body1"
          sx={{ textAlign: 'center', color: 'text.secondary', mb: 5, fontSize: '0.95rem' }}
        >
          {isHi
            ? 'रियल-टाइम सूचनाओं और महत्वपूर्ण घोषणाओं से आगे रहें'
            : 'Stay ahead with real-time notifications and critical announcements'}
        </Typography>

        {/* Cards Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: 3,
          }}
        >
          {updatesData?.map?.((item, idx) => (
            <Box
              key={idx}
              sx={{
                display: 'flex',
                gap: 2,
                p: 2.5,
                borderRadius: 3,
                bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#fafbfd',
                border: 1,
                borderColor: isDark ? 'rgba(255,255,255,0.06)' : '#eef0f4',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                '&:hover': {
                  boxShadow: isDark
                    ? '0 4px 20px rgba(0,0,0,0.4)'
                    : '0 4px 20px rgba(0,0,0,0.07)',
                  borderColor: isDark ? 'primary.dark' : 'primary.light',
                },
              }}
            >
              {/* Date Badge */}
              <Box
                sx={{
                  minWidth: 58,
                  height: 64,
                  borderRadius: 2,
                  bgcolor: item.color,
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Typography sx={{ fontWeight: 700, fontSize: '1.3rem', lineHeight: 1 }}>
                  {item.day}
                </Typography>
                <Typography sx={{ fontSize: '0.65rem', fontWeight: 600, textTransform: 'uppercase' }}>
                  {isHi ? item.monthHi : item.monthEn}
                </Typography>
                <Typography sx={{ fontSize: '0.6rem', opacity: 0.8 }}>
                  {item.year}
                </Typography>
              </Box>

              {/* Content */}
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <LocalOfferOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                  <Chip
                    label={isHi ? item.typeHi : item.typeEn}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      bgcolor: isDark ? 'rgba(255,255,255,0.08)' : '#f0f0f0',
                      color: 'text.secondary',
                    }}
                  />
                  <Chip
                    label={isHi ? item.categoryHi : item.categoryEn}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      bgcolor: 'primary.main',
                      color: '#fff',
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 1 }}>
                  {isHi ? item.descHi : item.descEn}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.3,
                    color: 'primary.main',
                    cursor: 'pointer',
                    justifyContent: 'flex-end',
                    '&:hover': { color: 'primary.dark' },
                  }}
                >
                  <Typography variant="body2" sx={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    {isHi ? 'और पढ़ें' : 'Read more'}
                  </Typography>
                  <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
