import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import LinkIcon from '@mui/icons-material/Link';
import { useTheme } from '@mui/material/styles';

/* MUI Icons for quick link items */
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import GroupsIcon from '@mui/icons-material/Groups';
import EventNoteIcon from '@mui/icons-material/EventNote';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ComputerIcon from '@mui/icons-material/Computer';
import CampaignIcon from '@mui/icons-material/Campaign';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined';

const quickLinksData = [
  { icon: SchoolIcon, color: '#00796b', bg: '#e0f2f1', bgDark: 'rgba(0,121,107,0.15)', labelEn: 'Teacher Training', labelHi: 'शिक्षक प्रशिक्षण' },
  { icon: MenuBookIcon, color: '#2e7d32', bg: '#e8f5e9', bgDark: 'rgba(46,125,50,0.15)', labelEn: 'Download Textbooks', labelHi: 'पाठ्यपुस्तकें डाउनलोड' },
  { icon: GroupsIcon, color: '#6a1b9a', bg: '#f3e5f5', bgDark: 'rgba(106,27,154,0.15)', labelEn: 'DIET Network', labelHi: 'DIET नेटवर्क' },
  { icon: EventNoteIcon, color: '#e65100', bg: '#fff3e0', bgDark: 'rgba(230,81,0,0.15)', labelEn: 'Academic Calendar', labelHi: 'शैक्षणिक कैलेंडर' },
  { icon: CloudDownloadIcon, color: '#00838f', bg: '#e0f7fa', bgDark: 'rgba(0,131,143,0.15)', labelEn: 'Downloads', labelHi: 'डाउनलोड' },
  { icon: AssignmentIcon, color: '#ad1457', bg: '#fce4ec', bgDark: 'rgba(173,20,87,0.15)', labelEn: 'Circulars & Orders', labelHi: 'परिपत्र एवं आदेश' },
  { icon: ComputerIcon, color: '#0277bd', bg: '#e1f5fe', bgDark: 'rgba(2,119,189,0.15)', labelEn: 'Online Courses', labelHi: 'ऑनलाइन कोर्स' },
  { icon: CampaignIcon, color: '#bf360c', bg: '#fbe9e7', bgDark: 'rgba(191,54,12,0.15)', labelEn: 'Notifications', labelHi: 'सूचनाएँ' },
  { icon: WorkspacePremiumIcon, color: '#1b5e20', bg: '#e8f5e9', bgDark: 'rgba(27,94,32,0.15)', labelEn: 'Certificates', labelHi: 'प्रमाण पत्र' },
  { icon: HelpOutlineIcon, color: '#4527a0', bg: '#ede7f6', bgDark: 'rgba(69,39,160,0.15)', labelEn: 'Help & Support', labelHi: 'सहायता एवं समर्थन' },
];

export default function QuickLinks({ language }) {
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.default', py: { xs: 5, md: 7 } }}>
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
            <LinkIcon sx={{ color: 'primary.main', fontSize: 24 }} />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {isHi ? 'त्वरित लिंक' : 'Quick Links'}
          </Typography>
        </Box>
        <Typography
          variant="body1"
          sx={{ textAlign: 'center', color: 'text.secondary', mb: 5, fontSize: '0.95rem' }}
        >
          {isHi
            ? 'सभी सेवाओं तक आसान पहुँच'
            : 'Access all services at your fingertips'}
        </Typography>

        {/* Grid of cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(3, 1fr)',
              md: 'repeat(5, 1fr)',
            },
            gap: { xs: 2, md: 3 },
          }}
        >
          {quickLinksData?.map?.((item, idx) => {
            const Icon = item.icon;
            return (
              <Box
                key={idx}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1.5,
                  p: 2.5,
                  bgcolor: 'background.paper',
                  borderRadius: 3,
                  cursor: 'pointer',
                  border: 1,
                  borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'transparent',
                  boxShadow: isDark
                    ? '0 2px 8px rgba(0,0,0,0.3)'
                    : '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: isDark
                      ? '0 8px 24px rgba(0,0,0,0.5)'
                      : '0 8px 24px rgba(0,0,0,0.1)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2.5,
                    bgcolor: isDark ? item.bgDark : item.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon sx={{ fontSize: 28, color: item.color }} />
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    textAlign: 'center',
                    fontSize: '0.82rem',
                    lineHeight: 1.3,
                  }}
                >
                  {isHi ? item.labelHi : item.labelEn}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
