import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonIcon from '@mui/icons-material/Person';
import { useTheme } from '@mui/material/styles';
import PageHeader from '../../../components/PageHeader/PageHeader';

export default function ContactUsPage() {
  const { language } = useOutletContext();
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '60vh' }}>
      <PageHeader title={isHi ? 'संपर्क करें' : 'Contact Us'} />
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Box
          sx={{
            bgcolor: 'background.paper',
            borderRadius: 3,
            p: { xs: 3, md: 4 },
            border: 1,
            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
            boxShadow: isDark
              ? '0 2px 12px rgba(0,0,0,0.3)'
              : '0 2px 12px rgba(0,0,0,0.04)',
          }}
        >
          {/* Secretary */}
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 3 }}>
            <PersonIcon sx={{ color: 'primary.main', fontSize: 28, mt: 0.3 }} />
            <Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem' }}>
                {isHi
                  ? 'सचिव, छत्तीसगढ़ शासन, स्कूल शिक्षा'
                  : 'Secretary, Govt. of Chhattisgarh, School Education'}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.05rem' }}>
                {isHi ? 'श्री परदेशी सिद्धार्थ कोमल' : 'Shri Pardeshi Siddhartha Komal'}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Director */}
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 3 }}>
            <PersonIcon sx={{ color: 'primary.main', fontSize: 28, mt: 0.3 }} />
            <Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem' }}>
                {isHi
                  ? 'निदेशक, राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद, छत्तीसगढ़, रायपुर'
                  : 'Director, State Council of Educational Research and Training, Chhattisgarh, Raipur'}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', fontSize: '1.05rem' }}>
                {isHi ? 'श्री ऋतुराज रघुवंशी' : 'Shri Rituraj Raghuvanshi'}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Phone numbers */}
          <Typography variant="body1" sx={{ fontWeight: 700, color: 'text.primary', mb: 2 }}>
            {isHi ? 'फोन' : 'Phone'} : 0771-2443596, 0771-2443496
          </Typography>

          {/* Contact Details Card */}
          <Box
            sx={{
              bgcolor: isDark ? 'rgba(43,108,176,0.08)' : 'rgba(43,108,176,0.04)',
              borderRadius: 2,
              p: 3,
              border: 1,
              borderColor: isDark ? 'rgba(43,108,176,0.2)' : 'rgba(43,108,176,0.1)',
              mb: 3,
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
              {isHi ? 'संपर्क करें:' : 'Contact Us:'}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <EmailIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                <Typography variant="body1" sx={{ color: 'text.primary' }}>
                  E-mail: scertcg@gmail.com
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  {isHi ? 'फोन' : 'Phone'}: 0771-2443596
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  {isHi ? 'फोन' : 'Phone'}: 0771-2443496
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <LocationOnIcon sx={{ color: 'primary.main', fontSize: 20, mt: 0.3 }} />
                <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  {isHi ? 'पता' : 'Address'}: BTI Ground Shankar Nagar, Raipur PIN-492007
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
