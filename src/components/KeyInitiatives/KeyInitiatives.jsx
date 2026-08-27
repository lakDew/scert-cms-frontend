import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import FlagIcon from '@mui/icons-material/Flag';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';
import PsychologyIcon from '@mui/icons-material/Psychology';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import { useTheme } from '@mui/material/styles';

const initiativesData = [
  {
    icon: FlagIcon,
    tagEn: 'Flagship Mission',
    tagHi: 'प्रमुख मिशन',
    titleEn: 'NIPUN Bharat / FLN Mission',
    titleHi: 'निपुण भारत / बुनियादी साक्षरता मिशन',
    descEn: 'Ensuring every child in Chhattisgarh achieves foundational literacy and numeracy skills by Grade 3 with activity-based learning kits.',
    descHi: 'गतिविधि आधारित शिक्षण किट के साथ कक्षा 3 तक छत्तीसगढ़ के प्रत्येक बच्चे में बुनियादी साक्षरता एवं संख्यात्मकता दक्षता सुनिश्चित करना।',
    accentColor: '#d97706',
  },
  {
    icon: CastForEducationIcon,
    tagEn: 'Teacher Empowerment',
    tagHi: 'शिक्षक सशक्तिकरण',
    titleEn: 'NISHTHA 3.0 & 4.0 Capacity Building',
    titleHi: 'निष्ठा 3.0 एवं 4.0 क्षमता निर्माण',
    descEn: 'Statewide online & offline modular pedagogical training for primary, middle, and secondary school educators across 33 districts.',
    descHi: '33 जिलों में प्राथमिक, माध्यमिक और उच्चतर माध्यमिक स्कूल के शिक्षकों के लिए राज्यव्यापी ऑनलाइन और ऑफलाइन मॉड्यूल आधारित प्रशिक्षण।',
    accentColor: '#2b6cb0',
  },
  {
    icon: MenuBookIcon,
    tagEn: 'Digital Education',
    tagHi: 'डिजिटल शिक्षा',
    tagIcon: WorkspacePremiumIcon,
    titleEn: 'DIKSHA Portal & E-Content Library',
    titleHi: 'दीक्षा पोर्टल एवं ई-सामग्री पुस्तकालय',
    descEn: 'QR-coded Energized Textbooks (ETBs), interactive video lessons, and digital assessment tools accessible state-wide.',
    descHi: 'क्यूआर-कोड ऊर्जावान पाठ्यपुस्तकें (ETBs), इंटरैक्टिव वीडियो पाठ और राज्य स्तर पर सुलभ डिजिटल मूल्यांकन उपकरण।',
    accentColor: '#059669',
  },
  {
    icon: PsychologyIcon,
    tagEn: 'Academic Innovation',
    tagHi: 'शैक्षणिक नवाचार',
    titleEn: 'Action Research Projects for DIETs',
    titleHi: 'DIETs हेतु क्रियात्मक अनुसंधान परियोजनाएं',
    descEn: 'Fostering problem-solving research culture among DIET faculty and master trainers to resolve classroom challenges.',
    descHi: 'कक्षा की चुनौतियों के समाधान के लिए DIET संकाय और मास्टर प्रशिक्षकों के बीच समस्या-समाधान अनुसंधान संस्कृति को बढ़ावा देना।',
    accentColor: '#7c3aed',
  },
];

export default function KeyInitiatives({ language }) {
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.default', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Chip
            label={isHi ? 'मुख्य योजनाएं एवं पहल' : 'State Flagship Programs'}
            size="small"
            sx={{
              bgcolor: isDark ? 'rgba(217,119,6,0.2)' : 'rgba(217,119,6,0.1)',
              color: 'secondary.main',
              fontWeight: 800,
              mb: 1.5,
              px: 1,
            }}
          />
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: 'text.primary',
              fontSize: { xs: '1.5rem', md: '2rem' },
              mb: 1,
            }}
          >
            {isHi ? 'SCERT छत्तीसगढ़ की प्रमुख पहल' : 'Key Educational Initiatives'}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', maxWidth: 700, mx: 'auto', fontSize: '0.95rem' }}
          >
            {isHi
              ? 'राज्य में गुणवत्तापूर्ण एवं समावेशी शिक्षा को सशक्त बनाने वाले हमारे मुख्य कार्यक्रम'
              : 'Empowering quality and inclusive education across Chhattisgarh through strategic programs'}
          </Typography>
        </Box>

        {/* Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: 3,
          }}
        >
          {initiativesData?.map?.((item, idx) => {
            const Icon = item.icon;
            return (
              <Paper
                key={idx}
                elevation={isDark ? 0 : 2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
                  borderLeft: `5px solid ${item.accentColor}`,
                  display: 'flex',
                  gap: 2.5,
                  alignItems: 'flex-start',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: isDark
                      ? '0 6px 20px rgba(0,0,0,0.4)'
                      : '0 6px 20px rgba(0,0,0,0.07)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: 2,
                    bgcolor: `${item.accentColor}15`,
                    color: item.accentColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon sx={{ fontSize: 28 }} />
                </Box>

                <Box sx={{ flex: 1 }}>
                  <Chip
                    label={isHi ? item.tagHi : item.tagEn}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      bgcolor: `${item.accentColor}20`,
                      color: item.accentColor,
                      mb: 1,
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      fontSize: '1.05rem',
                      mb: 0.8,
                    }}
                  >
                    {isHi ? item.titleHi : item.titleEn}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.86rem',
                      lineHeight: 1.6,
                    }}
                  >
                    {isHi ? item.descHi : item.descEn}
                  </Typography>
                </Box>
              </Paper>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
