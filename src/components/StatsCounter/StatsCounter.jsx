import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import GroupsIcon from '@mui/icons-material/Groups';
import HubIcon from '@mui/icons-material/Hub';
import { useTheme } from '@mui/material/styles';

const statsData = [
  {
    icon: SchoolIcon,
    number: '27',
    labelEn: 'DIET Centers',
    labelHi: 'जिला शिक्षा एवं प्रशिक्षण संस्थान',
    subEn: 'Across 33 Districts',
    subHi: '33 जिलों में फैले',
  },
  {
    icon: GroupsIcon,
    number: '1.5 Lakh+',
    labelEn: 'Teachers Trained',
    labelHi: 'प्रशिक्षित शिक्षक',
    subEn: 'NISHTHA & FLN Modules',
    subHi: 'निष्ठा एवं FLN मॉड्यूल',
  },
  {
    icon: MenuBookIcon,
    number: '120+',
    labelEn: 'Textbooks Published',
    labelHi: 'प्रकाशित पाठ्यपुस्तकें',
    subEn: 'NEP 2020 Framework',
    subHi: 'NEP 2020 ढांचा',
  },
  {
    icon: HubIcon,
    number: '3,000+',
    labelEn: 'BRCs & CRCs Network',
    labelHi: 'BRC एवं CRC नेटवर्क',
    subEn: 'Statewide Academic Support',
    subHi: 'राज्यव्यापी शैक्षणिक सहायता',
  },
];

export default function StatsCounter({ language }) {
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        background: isDark
          ? 'linear-gradient(135deg, #0b1728 0%, #152438 100%)'
          : 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: '#ffffff',
        py: { xs: 5, md: 6 },
        position: 'relative',
        overflow: 'hidden',
        borderTop: '3px solid #d97706',
        borderBottom: '3px solid #2b6cb0',
      }}
    >
      {/* Background ambient light */}
      <Box
        sx={{
          position: 'absolute',
          top: '-50%',
          left: '20%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          bgcolor: 'rgba(43,108,176,0.15)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {statsData?.map?.((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Box
                key={idx}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 2,
                  borderRadius: 3,
                  bgcolor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.3s ease, bgcolor 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    bgcolor: 'rgba(255, 255, 255, 0.08)',
                    borderColor: 'secondary.main',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    bgcolor: 'rgba(217, 119, 6, 0.18)',
                    border: '1px solid #d97706',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#f59e0b',
                    mb: 1.5,
                  }}
                >
                  <Icon sx={{ fontSize: 28 }} />
                </Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    color: '#ffffff',
                    fontSize: { xs: '1.6rem', md: '2.1rem' },
                    lineHeight: 1.1,
                    mb: 0.5,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat.number}
                </Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: '#f8fafc',
                    fontSize: '0.88rem',
                    mb: 0.3,
                  }}
                >
                  {isHi ? stat.labelHi : stat.labelEn}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'rgba(255,255,255,0.65)',
                    fontSize: '0.74rem',
                  }}
                >
                  {isHi ? stat.subHi : stat.subEn}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
