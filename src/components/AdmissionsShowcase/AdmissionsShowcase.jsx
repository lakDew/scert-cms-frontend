import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import { useTheme } from '@mui/material/styles';

const programmes = [
  {
    label: 'B.Ed. Departmental 2026–28',
    labelHi: 'बी.एड. विभागीय 2026–28',
    short: 'B.Ed.',
    color: '#2b6cb0',
    notices: [
      { title: 'B.Ed. Departmental 2026–28 admission advertisement', titleHi: 'बी.एड. विभागीय 2026–28 में प्रवेश हेतु विज्ञापन', detail: 'बी.एड. विभागीय 2026–28 में प्रवेश के लिए विज्ञापन जारी किया गया है।', isNew: true },
      { title: 'Apply Online for B.Ed. Departmental 2026–28', titleHi: 'बी.एड. विभागीय 2026–28 हेतु ऑनलाइन आवेदन', detail: 'पंजीयन दिनांक 15/04/2026 को 3.00 बजे से प्रारंभ होगा।', isNew: true },
      { title: 'B.Ed. Departmental Selection Examination 2026', titleHi: 'बी.एड. विभागीय चयन परीक्षा 2026 से संबंधित सूचना', detail: 'प्रवेश प्रक्रिया, परीक्षा कार्यक्रम और आवश्यक दस्तावेजों की जानकारी।' },
    ],
  },
  {
    label: 'M.Ed. Departmental 2026–28',
    labelHi: 'एम.एड. विभागीय 2026–28',
    short: 'M.Ed.',
    color: '#6d4caa',
    notices: [
      { title: 'M.Ed. Departmental Selection Examination 2026 – Final Model Answer', titleHi: 'एम.एड. विभागीय चयन परीक्षा 2026 का अंतिम Model Answer', detail: 'एम.एड. विभागीय चयन परीक्षा 2026 का अंतिम Model Answer यहां देखें।', isNew: true },
      { title: 'M.Ed. Departmental Model Answer – Objections', titleHi: 'एम.एड. विभागीय Model Answer दावा आपत्ति के लिए', detail: 'परीक्षा दिवस 21/07/2026 • दावा आपत्ति अंतिम तिथि 27/07/2026।' },
      { title: 'M.Ed. Curriculum 2026 Selection Examination', titleHi: 'एम.एड. पाठ्यक्रम 2026 की चयन परीक्षा', detail: 'चयन परीक्षा दिनांक 21/07/2026 को आयोजित होगी।' },
      { title: 'M.Ed. Departmental / Direct Entry 2026–28 advertisement', titleHi: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन', detail: 'एम.एड. विभागीय और सीधी भर्ती के लिए प्रवेश विज्ञापन।', isNew: true },
      { title: 'Apply Online for M.Ed. Departmental 2026–28', titleHi: 'एम.एड. विभागीय 2026–28 हेतु ऑनलाइन आवेदन', detail: 'पंजीयन दिनांक 15/04/2026 को 3.00 बजे से प्रारंभ होगा।', isNew: true },
    ],
  },
  {
    label: 'M.Ed. Direct Entry 2026–28',
    labelHi: 'एम.एड. सीधी भर्ती 2026–28',
    short: 'M.Ed. Direct',
    color: '#d97706',
    notices: [
      { title: 'M.Ed. Departmental / Direct Entry 2026–28 advertisement', titleHi: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन', detail: 'एम.एड. प्री-सर्विस (सीधी भर्ती) प्रवेश विज्ञापन।', isNew: true },
      { title: 'M.Ed. Curriculum 2026 Selection Examination', titleHi: 'एम.एड. पाठ्यक्रम 2026 की चयन परीक्षा', detail: 'चयन परीक्षा दिनांक 21/07/2026 को आयोजित होगी।' },
      { title: 'Apply Online for M.Ed. Pre Service (Direct Entry) 2026–28', titleHi: 'एम.एड. प्री-सर्विस (सीधी भर्ती) 2026–28 हेतु ऑनलाइन आवेदन', detail: 'पंजीयन दिनांक 15/04/2026 को 3.00 बजे से प्रारंभ होगा।', isNew: true },
    ],
  },
];

export default function AdmissionsShowcase({ language }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeNoticeIndex, setActiveNoticeIndex] = useState(null);
  const theme = useTheme();
  const isHi = language === 'hi';
  const active = programmes[activeIndex];
  const activeNotice = activeNoticeIndex === null ? null : active.notices[activeNoticeIndex];

  return (
    <Box component="section" id="admissions-showcase" sx={{ py: { xs: 6, md: 9 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2, mb: 4 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', mb: 1 }}>
              <FactCheckRoundedIcon sx={{ fontSize: 20 }} />
              <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: '0.12em' }}>
                {isHi ? 'प्रवेश एवं परीक्षा' : 'Admissions & examinations'}
              </Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', fontSize: { xs: '1.55rem', md: '2.15rem' } }}>
              {isHi ? '2026–28 कार्यक्रम सूचना केंद्र' : '2026–28 programme information centre'}
            </Typography>
            <Typography sx={{ mt: 1, color: 'text.secondary', maxWidth: 650 }}>
              {isHi ? 'कार्यक्रम चुनें और सभी महत्वपूर्ण सूचनाएं एक ही स्थान पर देखें।' : 'Select a programme and keep every important admission update in one place.'}
            </Typography>
          </Box>
          <Chip icon={<CalendarMonthRoundedIcon />} label="Academic session 2026–28" color="primary" variant="outlined" sx={{ display: { xs: 'none', sm: 'flex' }, fontWeight: 700 }} />
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '30% 70%' }, gap: { xs: 2, md: 3 } }}>
          <Box>
            <Typography sx={{ mb: 1.25, fontSize: '0.78rem', fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {isHi ? 'कार्यक्रम चुनें' : 'Choose a programme'}
            </Typography>
            <Stack spacing={1.25}>
              {programmes.map((programme, index) => {
                const selected = activeIndex === index;
                return (
                  <Paper
                    key={programme.label}
                    component="button"
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                      setActiveNoticeIndex(null);
                    }}
                    elevation={selected ? 3 : 0}
                    sx={{
                      width: '100%', p: 2, display: 'flex', alignItems: 'center', gap: 1.5, textAlign: 'left',
                      cursor: 'pointer', border: '1px solid', borderColor: selected ? programme.color : 'divider',
                      borderLeft: `5px solid ${programme.color}`, bgcolor: selected ? `${programme.color}0d` : 'background.paper',
                      transition: 'all 0.2s ease', '&:hover': { borderColor: programme.color, transform: 'translateX(3px)' },
                    }}
                  >
                    <Box sx={{ width: 42, height: 42, flexShrink: 0, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: `${programme.color}18`, color: programme.color }}>
                      <SchoolRoundedIcon />
                    </Box>
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', color: 'text.primary', lineHeight: 1.35 }}>
                        {isHi ? programme.labelHi : programme.label}
                      </Typography>
                      <Typography sx={{ mt: 0.4, fontSize: '0.75rem', color: 'text.secondary' }}>
                        {programme.notices.length} {isHi ? 'महत्वपूर्ण सूचनाएं' : 'important updates'}
                      </Typography>
                    </Box>
                    <ArrowForwardRoundedIcon sx={{ color: selected ? programme.color : 'text.disabled', fontSize: 20 }} />
                  </Paper>
                );
              })}
            </Stack>
          </Box>

          <Paper elevation={0} sx={{ overflow: 'hidden', border: '2px solid', borderColor: active.color, borderRadius: 3, bgcolor: 'background.default', boxShadow: `0 10px 30px ${active.color}18` }}>
            <Box sx={{ px: { xs: 2, md: 3 }, py: 2.25, color: '#fff', background: `linear-gradient(135deg, ${active.color} 0%, ${theme.palette.primary.dark} 100%)`, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 44, height: 44, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,0.16)' }}>
                <FactCheckRoundedIcon />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, lineHeight: 1.25 }}>{isHi ? active.labelHi : active.label}</Typography>
                <Typography sx={{ mt: 0.35, fontSize: '0.78rem', opacity: 0.82 }}>{active.notices.length} {isHi ? 'सूचनाएं उपलब्ध' : 'updates available'}</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', minHeight: 390 }}>
              {!activeNotice && (
                <Box sx={{ p: { xs: 2, md: 2.5 } }}>
                <Typography sx={{ mb: 1.5, fontWeight: 800, color: 'text.primary' }}>
                  {isHi ? 'महत्वपूर्ण विषय' : 'Notice topics'}
                </Typography>
                <Stack spacing={0.75}>
                  {active.notices.map((notice, index) => {
                    const selectedNotice = activeNoticeIndex === index;
                    return (
                      <Box
                        key={notice.title}
                        component="button"
                        type="button"
                        onClick={() => setActiveNoticeIndex(index)}
                        sx={{
                          width: '100%', p: 1.25, display: 'flex', alignItems: 'flex-start', gap: 1, textAlign: 'left',
                          cursor: 'pointer', border: 0, borderRadius: 1.5, color: 'text.primary', font: 'inherit',
                          bgcolor: selectedNotice ? `${active.color}14` : 'transparent',
                          borderLeft: `3px solid ${selectedNotice ? active.color : 'transparent'}`,
                          transition: 'all 0.18s ease', '&:hover': { bgcolor: `${active.color}10` },
                        }}
                      >
                        <Typography sx={{ flex: 1, fontSize: '0.8rem', lineHeight: 1.45, fontWeight: selectedNotice ? 800 : 600 }}>
                          {isHi ? notice.titleHi : notice.title}
                        </Typography>
                        {notice.isNew && <Chip label="NEW" size="small" sx={{ height: 18, fontSize: '0.56rem', fontWeight: 800, color: 'secondary.dark', bgcolor: 'rgba(217,119,6,0.13)' }} />}
                      </Box>
                    );
                  })}
                </Stack>
                </Box>
              )}

              {activeNotice && (
                <Box sx={{ p: { xs: 2, md: 3 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', bgcolor: 'background.paper' }}>
                <Box
                  component="button"
                  type="button"
                  onClick={() => setActiveNoticeIndex(null)}
                  sx={{ alignSelf: 'flex-start', mb: 2, display: 'inline-flex', alignItems: 'center', gap: 0.5, border: 0, bgcolor: 'transparent', color: 'primary.main', cursor: 'pointer', font: 'inherit', fontWeight: 800, fontSize: '0.82rem', '&:hover': { textDecoration: 'underline' } }}
                >
                  <ArrowBackRoundedIcon sx={{ fontSize: 18 }} />
                  {isHi ? 'विषय सूची पर वापस जाएं' : 'Back to notice topics'}
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <Box sx={{ width: 34, height: 34, display: 'grid', placeItems: 'center', borderRadius: 1.5, bgcolor: `${active.color}18`, color: active.color }}>
                    <FactCheckRoundedIcon sx={{ fontSize: 19 }} />
                  </Box>
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: active.color, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {isHi ? 'सूचना विवरण' : 'Notice information'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, flexWrap: 'wrap' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.4, color: 'text.primary' }}>
                    {isHi ? activeNotice.titleHi : activeNotice.title}
                  </Typography>
                  {activeNotice.isNew && <Chip label="NEW" size="small" sx={{ mt: 0.35, height: 20, fontSize: '0.6rem', fontWeight: 800, color: 'secondary.dark', bgcolor: 'rgba(217,119,6,0.13)' }} />}
                </Box>
                <Typography sx={{ mt: 2, p: 2, borderLeft: `4px solid ${active.color}`, borderRadius: '0 8px 8px 0', color: 'text.secondary', bgcolor: theme.palette.mode === 'dark' ? `${active.color}18` : `${active.color}0d`, lineHeight: 1.75 }}>
                  {activeNotice.detail}
                </Typography>
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary', fontSize: '0.76rem' }}>
                  <AccessTimeRoundedIcon sx={{ fontSize: 16 }} />
                  {isHi ? 'सूचना विवरण इसी स्थान पर प्रदर्शित है' : 'Details are displayed in this panel'}
                </Box>
                </Box>
              )}
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
