import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import GavelIcon from '@mui/icons-material/Gavel';
import { useTheme } from '@mui/material/styles';
import PageHeader from '../../../components/PageHeader/PageHeader';

export default function DisclaimerPage() {
  const { language } = useOutletContext();
  const isHi = language === 'hi';
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const sectionsEn = [
    {
      heading: 'General Information',
      text: 'This website is designed, developed and maintained by the State Council of Educational Research and Training (SCERT), Chhattisgarh. Though all efforts have been made to ensure the accuracy and currency of the content on this website, the same should not be construed as a statement of law or used for any legal purposes.',
    },
    {
      heading: 'External Links',
      text: 'At many places in this website, you shall find links to other websites/portals. These links have been placed for your convenience. SCERT Chhattisgarh is not responsible for the contents and reliability of the linked websites and does not necessarily endorse the views expressed in them.',
    },
    {
      heading: 'Copyright Policy',
      text: 'Material featured on this website may be reproduced free of charge after taking proper permission from SCERT Chhattisgarh. However, the material has to be reproduced accurately and not to be used in a derogatory manner or in a misleading context.',
    },
    {
      heading: 'Privacy Policy',
      text: 'We do not collect personal information for any purpose other than to respond to you. The information collected is subject to the provisions of applicable information technology laws and government regulations.',
    },
  ];

  const sectionsHi = [
    {
      heading: 'सामान्य जानकारी',
      text: 'यह वेबसाइट राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT), छत्तीसगढ़ द्वारा डिज़ाइन, विकसित और अनुरक्षित है। हालांकि इस वेबसाइट पर सामग्री की सटीकता और मुद्रा सुनिश्चित करने के लिए सभी प्रयास किए गए हैं, फिर भी इसे कानून का कथन नहीं माना जाना चाहिए या किसी कानूनी उद्देश्य के लिए उपयोग नहीं किया जाना चाहिए।',
    },
    {
      heading: 'बाहरी लिंक',
      text: 'इस वेबसाइट में कई जगहों पर आपको अन्य वेबसाइटों/पोर्टलों के लिंक मिलेंगे। ये लिंक आपकी सुविधा के लिए रखे गए हैं। SCERT छत्तीसगढ़ लिंक की गई वेबसाइटों की सामग्री और विश्वसनीयता के लिए जिम्मेदार नहीं है।',
    },
    {
      heading: 'कॉपीराइट नीति',
      text: 'इस वेबसाइट पर प्रदर्शित सामग्री को SCERT छत्तीसगढ़ से उचित अनुमति लेने के बाद निःशुल्क पुनर्प्रस्तुत किया जा सकता है। हालांकि, सामग्री को सटीक रूप से पुनर्प्रस्तुत किया जाना चाहिए।',
    },
    {
      heading: 'गोपनीयता नीति',
      text: 'हम आपको जवाब देने के अलावा किसी अन्य उद्देश्य के लिए व्यक्तिगत जानकारी एकत्र नहीं करते हैं। एकत्र की गई जानकारी लागू सूचना प्रौद्योगिकी कानूनों और सरकारी विनियमों के प्रावधानों के अधीन है।',
    },
  ];

  const sections = isHi ? sectionsHi : sectionsEn;

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '60vh' }}>
      <PageHeader title={isHi ? 'अस्वीकरण' : 'Disclaimer'} />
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
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <GavelIcon sx={{ color: 'primary.main', fontSize: 28 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
              {isHi ? 'अस्वीकरण' : 'Disclaimer'}
            </Typography>
          </Box>

          {sections?.map?.((section, idx) => (
            <Box key={idx} sx={{ mb: 3 }}>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 1,
                  fontSize: '1rem',
                }}
              >
                {section.heading}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.8,
                  textAlign: 'justify',
                  pl: 2,
                  borderLeft: '3px solid',
                  borderLeftColor: 'primary.light',
                }}
              >
                {section.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
