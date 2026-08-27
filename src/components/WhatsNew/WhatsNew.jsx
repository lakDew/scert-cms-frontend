import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useTheme } from '@mui/material/styles';

const announcementsEn = [
  {
    title: 'Revised Academic Calendar for Session 2026-27 Released',
    desc: 'SCERT Chhattisgarh has released the revised academic calendar for the session 2026-27. All DIETs, BRCs, and schools are advised to follow the updated schedule for curriculum implementation and assessment activities.',
  },
  {
    title: 'Online Registration Open for D.El.Ed. Entrance Examination 2026',
    desc: 'Applications are invited for the D.El.Ed. entrance examination 2026. Eligible candidates can register through the SCERT portal. Last date for online registration: 20th August 2026.',
  },
  {
    title: 'State-Level Workshop on Foundational Literacy & Numeracy',
    desc: 'A 3-day state-level workshop on FLN Mission will be organized at SCERT Campus, Raipur from 10th-12th August 2026. All DIET principals and nodal officers are requested to participate.',
  },
];

const announcementsHi = [
  {
    title: 'सत्र 2026-27 के लिए संशोधित शैक्षणिक कैलेंडर जारी',
    desc: 'SCERT छत्तीसगढ़ ने सत्र 2026-27 के लिए संशोधित शैक्षणिक कैलेंडर जारी किया है। सभी DIET, BRC और स्कूलों को पाठ्यक्रम कार्यान्वयन के लिए अद्यतन कार्यक्रम का पालन करने की सलाह दी जाती है।',
  },
  {
    title: 'D.El.Ed. प्रवेश परीक्षा 2026 के लिए ऑनलाइन पंजीकरण शुरू',
    desc: 'D.El.Ed. प्रवेश परीक्षा 2026 के लिए आवेदन आमंत्रित किए जाते हैं। पात्र उम्मीदवार SCERT पोर्टल के माध्यम से पंजीकरण कर सकते हैं। अंतिम तिथि: 20 अगस्त 2026।',
  },
  {
    title: 'बुनियादी साक्षरता एवं संख्यात्मकता पर राज्य स्तरीय कार्यशाला',
    desc: 'FLN मिशन पर 3 दिवसीय राज्य स्तरीय कार्यशाला 10-12 अगस्त 2026 को SCERT कैम्पस, रायपुर में आयोजित की जाएगी। सभी DIET प्राचार्यों और नोडल अधिकारियों से भाग लेने का अनुरोध है।',
  },
];

export default function WhatsNew({ language }) {
  const isHi = language === 'hi';
  const data = isHi ? announcementsHi : announcementsEn;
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
              bgcolor: isDark ? 'rgba(217,119,6,0.15)' : '#fff8e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <InfoOutlinedIcon sx={{ color: 'secondary.main', fontSize: 24 }} />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {isHi ? 'नया क्या है' : "What's New"}
          </Typography>
        </Box>
        <Typography
          variant="body1"
          sx={{ textAlign: 'center', color: 'text.secondary', mb: 4, fontSize: '0.95rem' }}
        >
          {isHi
            ? 'नवीनतम घोषणाओं से अपडेट रहें'
            : 'Stay updated with the latest announcements'}
        </Typography>

        {/* Announcement Cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {data?.map?.((item, idx) => (
            <Box
              key={idx}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                p: 2.5,
                borderRadius: 2,
                border: 1,
                borderColor: isDark ? 'rgba(217,119,6,0.2)' : '#fff3e0',
                borderLeft: '4px solid',
                borderLeftColor: 'secondary.main',
                bgcolor: isDark ? 'rgba(217,119,6,0.04)' : '#fffdf7',
                transition: 'box-shadow 0.2s ease',
                '&:hover': {
                  boxShadow: isDark
                    ? '0 4px 16px rgba(217,119,6,0.1)'
                    : '0 4px 16px rgba(217,119,6,0.15)',
                },
              }}
            >
              <InfoOutlinedIcon sx={{ color: 'secondary.main', fontSize: 22, mt: 0.3, flexShrink: 0 }} />
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5, fontSize: '0.95rem' }}
                >
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                  {item.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
