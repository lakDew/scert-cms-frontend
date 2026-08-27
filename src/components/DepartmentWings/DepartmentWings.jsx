import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SchoolIcon from '@mui/icons-material/School';
import ScienceIcon from '@mui/icons-material/Science';
import ComputerIcon from '@mui/icons-material/Computer';
import PsychologicalPageIcon from '@mui/icons-material/Psychology';
import Diversity3Icon from '@mui/icons-material/Diversity3';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTheme } from '@mui/material/styles';

const departmentsData = [
  {
    icon: AutoStoriesIcon,
    titleEn: 'Curriculum & Textbooks Wing',
    titleHi: 'पाठ्यक्रम एवं पाठ्यपुस्तक प्रभाग',
    descEn: 'Design and publication of textbooks, workbooks, and teacher handbooks for classes 1-12 aligned with NEP 2020.',
    descHi: 'NEP 2020 के अनुरूप कक्षा 1-12 के लिए पाठ्यपुस्तकों, कार्यपुस्तिकाओं और शिक्षक निर्देशिकाओं का निर्माण एवं प्रकाशन।',
    color: '#0284c7',
  },
  {
    icon: SchoolIcon,
    titleEn: 'Teacher Education & DIET Wing',
    titleHi: 'शिक्षक शिक्षा एवं DIET प्रभाग',
    descEn: 'Coordination of 27 DIETs, D.El.Ed., B.Ed. programs, and continuous professional development of in-service teachers.',
    descHi: '27 DIETs, D.El.Ed., B.Ed. कार्यक्रमों का समन्वय और सेवारत शिक्षकों का सतत व्यावसायिक विकास।',
    color: '#059669',
  },
  {
    icon: PsychologicalPageIcon,
    titleEn: 'Research & Assessment Wing',
    titleHi: 'अनुसंधान एवं मूल्यांकन प्रभाग',
    descEn: 'Conducting educational action research, state learning achievement surveys (SLAS), and CCE evaluation frameworks.',
    descHi: 'शैक्षणिक क्रियात्मक अनुसंधान, राज्य शिक्षण उपलब्धि सर्वेक्षण (SLAS) और CCE मूल्यांकन ढांचे का संचालन।',
    color: '#7c3aed',
  },
  {
    icon: ComputerIcon,
    titleEn: 'ICT & Educational Technology',
    titleHi: 'आई.सी.टी. एवं शैक्षिक प्रौद्योगिकी',
    descEn: 'Development of digital e-content, DIKSHA portal integration, smart classroom tools, and teacher webinars.',
    descHi: 'डिजिटल ई-सामग्री का विकास, दीक्षा पोर्टल एकीकरण, स्मार्ट क्लासरूम टूल और शिक्षक वेबिनार।',
    color: '#ea580c',
  },
  {
    icon: ScienceIcon,
    titleEn: 'Science & Mathematics Wing',
    titleHi: 'विज्ञान एवं गणित प्रभाग',
    descEn: 'Organizing State-level Science & Math Exhibitions, INSPIRE awards, STEM labs, and science teacher training.',
    descHi: 'राज्य स्तरीय विज्ञान और गणित प्रदर्शनी, इंस्पायर अवार्ड्स, स्टेम लैब और विज्ञान शिक्षक प्रशिक्षण का आयोजन।',
    color: '#dc2626',
  },
  {
    icon: Diversity3Icon,
    titleEn: 'Inclusive & Vocational Wing',
    titleHi: 'समावेशी एवं व्यावसायिक शिक्षा',
    descEn: 'Promoting inclusive education for CWSN children, vocational training modules, and life skills curriculum.',
    descHi: 'दिव्यांग बच्चों के लिए समावेशी शिक्षा, व्यावसायिक प्रशिक्षण मॉड्यूल और जीवन कौशल पाठ्यक्रम का संवर्धन।',
    color: '#4f46e5',
  },
];

export default function DepartmentWings({ language }) {
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.paper', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 800,
              color: 'primary.main',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              display: 'block',
              mb: 0.8,
            }}
          >
            {isHi ? 'संगठनात्मक संरचना' : 'Organizational Wings'}
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: 'text.primary',
              fontSize: { xs: '1.5rem', md: '2rem' },
              mb: 1,
            }}
          >
            {isHi ? 'SCERT छत्तीसगढ़ के शैक्षणिक प्रभाग' : 'Academic Wings of SCERT CG'}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', maxWidth: 680, mx: 'auto', fontSize: '0.95rem' }}
          >
            {isHi
              ? 'स्कूली शिक्षा में उत्कृष्टता और नवाचार लाने वाले हमारे 6 प्रमुख शैक्षणिक विभाग'
              : 'Our 6 core academic divisions driving excellence and innovation in school education'}
          </Typography>
        </Box>

        {/* Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {departmentsData?.map?.((dept, idx) => {
            const Icon = dept.icon;
            return (
              <Paper
                key={idx}
                elevation={isDark ? 0 : 2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: dept.color,
                    boxShadow: isDark
                      ? `0 8px 24px ${dept.color}25`
                      : `0 8px 24px ${dept.color}18`,
                  },
                }}
              >
                <Box>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 2.5,
                      bgcolor: `${dept.color}15`,
                      color: dept.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                    }}
                  >
                    <Icon sx={{ fontSize: 28 }} />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      fontSize: '1.05rem',
                      mb: 1,
                      lineHeight: 1.3,
                    }}
                  >
                    {isHi ? dept.titleHi : dept.titleEn}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.85rem',
                      lineHeight: 1.6,
                      mb: 2,
                    }}
                  >
                    {isHi ? dept.descHi : dept.descEn}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    color: dept.color,
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  <span>{isHi ? 'विस्तार से देखें' : 'Learn More'}</span>
                  <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Box>
              </Paper>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
