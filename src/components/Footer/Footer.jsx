import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import { useTheme } from '@mui/material/styles';

const quickLinksFooterEn = [
  'Home', 'About SCERT', 'Teacher Training', 'Textbooks',
  'Academic Calendar', 'Downloads', 'Photo Gallery', 'Contact Us',
];
const quickLinksFooterHi = [
  'होम', 'SCERT के बारे में', 'शिक्षक प्रशिक्षण', 'पाठ्यपुस्तकें',
  'शैक्षणिक कैलेंडर', 'डाउनलोड', 'फोटो गैलरी', 'संपर्क करें',
];

const importantLinksEn = [
  'Ministry of Education', 'NCERT', 'NIOS', 'DIKSHA Portal',
  'Chhattisgarh Govt.', 'Samagra Shiksha', 'RTI Portal', 'Grievance Portal',
];
const importantLinksHi = [
  'शिक्षा मंत्रालय', 'NCERT', 'NIOS', 'दीक्षा पोर्टल',
  'छत्तीसगढ़ सरकार', 'समग्र शिक्षा', 'RTI पोर्टल', 'शिकायत पोर्टल',
];

export default function Footer({ language }) {
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  /* Footer always uses dark bg — slightly different between light/dark mode */
  const footerBg = isDark ? '#0b111e' : '#1e293b';
  const footerBottomBg = isDark ? '#070b14' : '#0f172a';

  return (
    <Box component="footer">
      {/* Main Footer */}
      <Box sx={{ bgcolor: footerBg, color: '#fff', py: { xs: 4, md: 6 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: { xs: 4, md: 3 },
            }}
          >
            {/* About */}
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    bgcolor: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#1a365d',
                    fontWeight: 700,
                    fontSize: '0.55rem',
                    textAlign: 'center',
                    lineHeight: 1.1,
                  }}
                >
                  SCERT<br />CG
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  SCERT Chhattisgarh
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, fontSize: '0.82rem' }}>
                {isHi
                  ? 'राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद, छत्तीसगढ़ शिक्षा विभाग के अंतर्गत एक शीर्ष शैक्षणिक संस्था है।'
                  : 'State Council of Educational Research and Training, Chhattisgarh is the apex academic body under the Department of Education.'}
              </Typography>

              {/* Social Icons */}
              <Box sx={{ display: 'flex', gap: 0.5, mt: 2 }}>
                {[FacebookIcon, XIcon, YouTubeIcon, InstagramIcon].map((Icon, i) => (
                  <IconButton
                    key={i}
                    size="small"
                    sx={{
                      color: 'rgba(255,255,255,0.7)',
                      bgcolor: 'rgba(255,255,255,0.1)',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' },
                    }}
                  >
                    <Icon sx={{ fontSize: 18 }} />
                  </IconButton>
                ))}
              </Box>
            </Box>

            {/* Quick Links */}
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, fontSize: '0.95rem' }}>
                {isHi ? 'त्वरित लिंक' : 'Quick Links'}
              </Typography>
              {(isHi ? quickLinksFooterHi : quickLinksFooterEn)?.map?.((link, i) => (
                <Typography
                  key={i}
                  variant="body2"
                  sx={{
                    color: 'rgba(255,255,255,0.7)',
                    py: 0.4,
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                    transition: 'color 0.15s, padding-left 0.15s',
                    '&:hover': { color: '#fff', pl: 0.5 },
                    '&::before': { content: '"›  "' },
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Box>

            {/* Important Links */}
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, fontSize: '0.95rem' }}>
                {isHi ? 'महत्वपूर्ण लिंक' : 'Important Links'}
              </Typography>
              {(isHi ? importantLinksHi : importantLinksEn)?.map?.((link, i) => (
                <Typography
                  key={i}
                  variant="body2"
                  sx={{
                    color: 'rgba(255,255,255,0.7)',
                    py: 0.4,
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                    transition: 'color 0.15s, padding-left 0.15s',
                    '&:hover': { color: '#fff', pl: 0.5 },
                    '&::before': { content: '"›  "' },
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Box>

            {/* Contact */}
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, fontSize: '0.95rem' }}>
                {isHi ? 'संपर्क करें' : 'Contact Us'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 1.5, alignItems: 'flex-start' }}>
                <LocationOnIcon sx={{ fontSize: 18, mt: 0.3, color: 'rgba(255,255,255,0.7)', flexShrink: 0 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                  {isHi
                    ? 'SCERT कैम्पस, शंकर नगर, रायपुर - 492007, छत्तीसगढ़'
                    : 'SCERT Campus, Shankar Nagar, Raipur - 492007, Chhattisgarh'}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, mb: 1.5, alignItems: 'center' }}>
                <PhoneIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.7)' }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem' }}>
                  0771-2443696, 2443697
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, mb: 1.5, alignItems: 'center' }}>
                <EmailIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.7)' }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.82rem' }}>
                  scert.cg@gov.in
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Bottom Bar */}
      <Box sx={{ bgcolor: footerBottomBg, py: 1.8 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>
              © 2026 SCERT Chhattisgarh. {isHi ? 'सभी अधिकार सुरक्षित।' : 'All Rights Reserved.'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {[
                { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
                { en: 'Terms of Use', hi: 'उपयोग की शर्तें' },
                { en: 'Disclaimer', hi: 'अस्वीकरण' },
                { en: 'Sitemap', hi: 'साइटमैप' },
              ].map((item, i) => (
                <Typography
                  key={i}
                  variant="caption"
                  sx={{
                    color: 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    fontSize: '0.73rem',
                    '&:hover': { color: '#fff' },
                  }}
                >
                  {isHi ? item.hi : item.en}
                </Typography>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
