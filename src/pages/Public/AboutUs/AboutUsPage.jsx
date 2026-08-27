import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FaxIcon from '@mui/icons-material/Fax';
import PersonIcon from '@mui/icons-material/Person';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import FlagIcon from '@mui/icons-material/Flag';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useTheme } from '@mui/material/styles';
import PageHeader from '../../../components/PageHeader/PageHeader';

export default function AboutUsPage() {
  const { language } = useOutletContext();
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const objectivesEn = [
    'Formulation of curriculum and textbooks for primary, upper primary, and secondary schools.',
    'Planning and executing in-service and pre-service teacher education programs (D.El.Ed., B.Ed.).',
    'Providing academic guidance and supervision to 27 DIETs across Chhattisgarh.',
    'Conducting educational research, SLAS surveys, and action research to enhance classroom learning.',
    'Integrating ICT tools, DIKSHA digital content, and smart classrooms in government schools.',
    'Developing learning outcome frameworks, CCE assessment guidelines, and model question banks.',
  ];

  const objectivesHi = [
    'प्राथमिक, उच्च प्राथमिक एवं माध्यमिक विद्यालयों हेतु पाठ्यक्रम एवं पाठ्यपुस्तकों का निर्माण।',
    'सेवाकालीन एवं सेवा-पूर्व शिक्षक शिक्षा कार्यक्रमों (D.El.Ed., B.Ed.) की योजना एवं क्रियान्वयन।',
    'छत्तीसगढ़ के 27 DIETs को शैक्षणिक मार्गदर्शन एवं पर्यवेक्षण प्रदान करना।',
    'कक्षा शिक्षण में सुधार हेतु शैक्षणिक अनुसंधान, SLAS सर्वेक्षण एवं क्रियात्मक अनुसंधान का संचालन।',
    'शासकीय शालाओं में ICT टूल, दीक्षा डिजिटल सामग्री एवं स्मार्ट क्लासरूम का एकीकरण।',
    'सीखने के प्रतिफल (Learning Outcomes), CCE मूल्यांकन दिशानिर्देश एवं मॉडल प्रश्न बैंक तैयार करना।',
  ];

  const objectives = isHi ? objectivesHi : objectivesEn;

  return (
    <Box sx={{ bgcolor: 'background.default', pb: { xs: 5, md: 8 } }}>
      <PageHeader title={isHi ? 'हमारे बारे में' : 'About SCERT Chhattisgarh'} />

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {/* SCERT Introduction */}
        <Paper
          elevation={isDark ? 0 : 2}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            bgcolor: 'background.paper',
            border: 1,
            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
            mb: 5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.65rem',
              }}
            >
              SCERT
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main' }}>
                State Council of Educational Research & Training
              </Typography>
              <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद, छत्तीसगढ़ (रायपुर)
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="body1"
            sx={{ color: 'text.primary', lineHeight: 1.85, mb: 3, fontSize: '0.96rem', textAlign: 'justify' }}
          >
            {isHi
              ? 'राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT), छत्तीसगढ़ स्कूल शिक्षा विभाग के अंतर्गत एक शीर्ष शैक्षणिक संस्थान है। यह स्कूली शिक्षा के गुणवत्तापूर्ण विकास हेतु पाठ्यक्रम निर्माण, पाठ्यपुस्तकों की तैयारी, शिक्षक प्रशिक्षण, और शैक्षणिक शोध कार्य करता है। यह छत्तीसगढ़ सरकार को स्कूली शिक्षा से संबंधित नीतिगत मामलों में प्रमुख शैक्षणिक सलाह प्रदान करता है।'
              : 'State Council of Educational Research and Training (SCERT), Chhattisgarh is the apex academic body under the Department of School Education. It is responsible for curriculum formulation, textbook preparation, teacher capacity building, and educational research across the state. SCERT advises the State Government on academic policies, teacher training standards, and educational innovations.'}
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 3,
              mt: 1,
            }}
          >
            {/* Vision */}
            <Box
              sx={{
                p: 3,
                borderRadius: 3,
                bgcolor: isDark ? 'rgba(43,108,176,0.12)' : 'rgba(43,108,176,0.05)',
                border: '1px solid',
                borderColor: isDark ? 'rgba(43,108,176,0.3)' : 'rgba(43,108,176,0.15)',
                height: '100%',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', mb: 1.5 }}>
                <LightbulbIcon sx={{ fontSize: 24 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {isHi ? 'हमारी दृष्टि (Vision)' : 'Our Vision'}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                {isHi
                  ? 'छत्तीसगढ़ के प्रत्येक बच्चे को समावेशी, समतामूलक, और गुणवत्तापूर्ण शिक्षा प्रदान करना; तथा शिक्षकों को आधुनिक शिक्षण विधियों और नवाचारों से सशक्त बनाना।'
                  : 'To ensure inclusive, equitable, and high-quality school education for every child in Chhattisgarh by empowering educators with modern pedagogy, digital skills, and innovative learning practices.'}
              </Typography>
            </Box>

            {/* Mission */}
            <Box
              sx={{
                p: 3,
                borderRadius: 3,
                bgcolor: isDark ? 'rgba(217,119,6,0.12)' : 'rgba(217,119,6,0.05)',
                border: '1px solid',
                borderColor: isDark ? 'rgba(217,119,6,0.3)' : 'rgba(217,119,6,0.15)',
                height: '100%',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'secondary.main', mb: 1.5 }}>
                <FlagIcon sx={{ fontSize: 24 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {isHi ? 'हमारा मिशन (Mission)' : 'Our Mission'}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                {isHi
                  ? 'NEP 2020 के अनुरूप बाल-केंद्रित पाठ्यक्रम तैयार करना, 27 DIETs के माध्यम से निरंतर शिक्षक प्रशिक्षण देना, और डिजिटल ई-लर्निंग सामग्री (दीक्षा) को सुलभ बनाना।'
                  : 'To craft learner-centric curricula aligned with NEP 2020, mentor 27 DIETs for continuous teacher professional development, and expand digital e-learning ecosystems statewide.'}
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Leadership Details */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', mb: 3 }}>
            {isHi ? 'नेतृत्व एवं उच्च अधिकारी' : 'Administrative Leadership'}
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 3,
            }}
          >
            {/* Secretary */}
            <Paper
              elevation={isDark ? 0 : 2}
              sx={{
                p: 3,
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 2.5,
                bgcolor: 'background.paper',
                border: 1,
                borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
              }}
            >
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: 'primary.main',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '1.5rem',
                }}
              >
                <PersonIcon sx={{ fontSize: 36 }} />
              </Avatar>
              <Box>
                <Chip
                  label={isHi ? 'सचिव' : 'Secretary'}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.68rem', fontWeight: 700, mb: 0.5 }}
                />
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.1rem' }}>
                  {isHi ? 'श्री परदेशी सिद्धार्थ कोमल (IAS)' : 'Shri Pardeshi Siddhartha Komal (IAS)'}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem' }}>
                  {isHi ? 'सचिव, स्कूल शिक्षा विभाग, छत्तीसगढ़ शासन' : 'Secretary, Department of School Education, Govt. of CG'}
                </Typography>
              </Box>
            </Paper>

            {/* Director */}
            <Paper
              elevation={isDark ? 0 : 2}
              sx={{
                p: 3,
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 2.5,
                bgcolor: 'background.paper',
                border: 1,
                borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
              }}
            >
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: 'secondary.main',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '1.5rem',
                }}
              >
                <PersonIcon sx={{ fontSize: 36 }} />
              </Avatar>
              <Box>
                <Chip
                  label={isHi ? 'निदेशक' : 'Director'}
                  size="small"
                  color="secondary"
                  sx={{ height: 20, fontSize: '0.68rem', fontWeight: 700, mb: 0.5 }}
                />
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.1rem' }}>
                  {isHi ? 'श्री ऋतुराज रघुवंशी (IAS)' : 'Shri Rituraj Raghuvanshi (IAS)'}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem' }}>
                  {isHi ? 'निदेशक, SCERT छत्तीसगढ़ (रायपुर)' : 'Director, SCERT Chhattisgarh (Raipur)'}
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Box>

        {/* Major Objectives */}
        <Paper
          elevation={isDark ? 0 : 2}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            bgcolor: 'background.paper',
            border: 1,
            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
            mb: 5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <TrackChangesIcon sx={{ color: 'primary.main', fontSize: 28 }} />
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              {isHi ? 'प्रमुख उद्देश्य एवं कार्य' : 'Core Objectives & Functions'}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 2,
            }}
          >
            {objectives?.map?.((obj, idx) => (
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }} key={idx}>
                <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.2, flexShrink: 0 }} />
                <Typography variant="body1" sx={{ color: 'text.primary', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {obj}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        {/* Contact info box */}
        <Paper
          elevation={isDark ? 0 : 2}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            bgcolor: isDark ? 'rgba(30,41,59,0.5)' : '#f8fafc',
            border: 1,
            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
            {isHi ? 'सम्पर्क विवरण' : 'Official Headquarters Contact'}
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: 3,
            }}
          >
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
              <LocationOnIcon sx={{ color: 'primary.main', fontSize: 20, mt: 0.3 }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 600 }}>
                  {isHi ? 'पता' : 'Address'}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  BTI Ground Shankar Nagar, Raipur PIN-492007
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <PhoneIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 600 }}>
                  {isHi ? 'फोन' : 'Phone'}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  0771-2443596 / 2443496
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <EmailIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 600 }}>
                  {isHi ? 'ई-मेल' : 'E-mail'}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  scertcg@gmail.com
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <FaxIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', fontWeight: 600 }}>
                  {isHi ? 'फैक्स' : 'FAX'}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  0771-2443496
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
