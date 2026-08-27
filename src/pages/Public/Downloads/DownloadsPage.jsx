import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import ImageIcon from '@mui/icons-material/Image';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DownloadIcon from '@mui/icons-material/Download';
import { useTheme } from '@mui/material/styles';
import PageHeader from '../../../components/PageHeader/PageHeader';

const downloadsEn = [
  {
    title: 'Academic Calendar 2026-27',
    desc: 'Complete academic calendar with important dates, holidays, and examination schedules.',
    category: 'Calendar',
    format: 'PDF',
    size: '2.4 MB',
    date: 'July 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'NCERT Textbooks — Class 1 to 5 (Hindi Medium)',
    desc: 'Download all NCERT prescribed textbooks for primary classes in Hindi medium.',
    category: 'Textbooks',
    format: 'PDF',
    size: '45 MB',
    date: 'June 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'D.El.Ed. Entrance Exam Syllabus 2026',
    desc: 'Detailed syllabus and exam pattern for D.El.Ed. entrance examination 2026.',
    category: 'Syllabus',
    format: 'PDF',
    size: '1.2 MB',
    date: 'June 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'Teacher Training Module — NISHTHA 3.0',
    desc: 'Complete training material for NISHTHA 3.0 Batch 4 — Block Resource Coordinators.',
    category: 'Training',
    format: 'DOCX',
    size: '8.6 MB',
    date: 'May 2026',
    icon: DescriptionIcon,
    iconColor: '#2e7d32',
  },
  {
    title: 'CCE Guidelines — Primary & Middle Level',
    desc: 'Revised Continuous Comprehensive Evaluation (CCE) guidelines for classes 1 to 8.',
    category: 'Syllabus',
    format: 'PDF',
    size: '3.1 MB',
    date: 'April 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'Model Question Bank — Class 10th Board (Math & Science)',
    desc: 'Practice question papers with marking schemes designed by SCERT subject experts.',
    category: 'Question Bank',
    format: 'PDF',
    size: '5.8 MB',
    date: 'March 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'State Action Research Journal — Volume 12',
    desc: 'Collection of peer-reviewed action research papers submitted by DIET faculty members.',
    category: 'Research',
    format: 'PDF',
    size: '12.4 MB',
    date: 'February 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'SCERT Official Logo & Brand Assets',
    desc: 'Official SCERT Chhattisgarh logo vector and png assets for government documentation.',
    category: 'Media',
    format: 'PNG',
    size: '520 KB',
    date: 'January 2026',
    icon: ImageIcon,
    iconColor: '#6a1b9a',
  },
];

const downloadsHi = [
  {
    title: 'शैक्षणिक कैलेंडर 2026-27',
    desc: 'महत्वपूर्ण तिथियों, छुट्टियों और परीक्षा कार्यक्रमों के साथ पूर्ण शैक्षणिक कैलेंडर।',
    category: 'Calendar',
    format: 'PDF',
    size: '2.4 MB',
    date: 'जुलाई 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'NCERT पाठ्यपुस्तकें — कक्षा 1 से 5 (हिन्दी माध्यम)',
    desc: 'हिन्दी माध्यम में प्राथमिक कक्षाओं के लिए सभी NCERT निर्धारित पाठ्यपुस्तकें डाउनलोड करें।',
    category: 'Textbooks',
    format: 'PDF',
    size: '45 MB',
    date: 'जून 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'D.El.Ed. प्रवेश परीक्षा पाठ्यक्रम 2026',
    desc: 'D.El.Ed. प्रवेश परीक्षा 2026 का विस्तृत पाठ्यक्रम और परीक्षा पैटर्न।',
    category: 'Syllabus',
    format: 'PDF',
    size: '1.2 MB',
    date: 'जून 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'शिक्षक प्रशिक्षण मॉड्यूल — निष्ठा 3.0',
    desc: 'निष्ठा 3.0 बैच 4 का पूर्ण प्रशिक्षण सामग्री — ब्लॉक संसाधन समन्वयक।',
    category: 'Training',
    format: 'DOCX',
    size: '8.6 MB',
    date: 'मई 2026',
    icon: DescriptionIcon,
    iconColor: '#2e7d32',
  },
  {
    title: 'CCE दिशानिर्देश — प्राथमिक एवं उच्च प्राथमिक स्तर',
    desc: 'कक्षा 1 से 8 के लिए संशोधित सतत व्यापक मूल्यांकन (CCE) दिशानिर्देश।',
    category: 'Syllabus',
    format: 'PDF',
    size: '3.1 MB',
    date: 'अप्रैल 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'मॉडल प्रश्न बैंक — 10वीं बोर्ड (गणित एवं विज्ञान)',
    desc: 'SCERT विषय विशेषज्ञों द्वारा तैयार अंक योजना के साथ अभ्यास प्रश्न पत्र।',
    category: 'Question Bank',
    format: 'PDF',
    size: '5.8 MB',
    date: 'मार्च 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'राज्य क्रियात्मक अनुसंधान जर्नल — अंक 12',
    desc: 'DIET संकाय सदस्यों द्वारा प्रस्तुत समीक्षाकृत क्रियात्मक अनुसंधान पत्रों का संग्रह।',
    category: 'Research',
    format: 'PDF',
    size: '12.4 MB',
    date: 'फरवरी 2026',
    icon: PictureAsPdfIcon,
    iconColor: '#d32f2f',
  },
  {
    title: 'SCERT लोगो एवं ब्रांड एसेट्स',
    desc: 'सरकारी दस्तावेजों हेतु उच्च गुणवत्ता में आधिकारिक SCERT छत्तीसगढ़ लोगो।',
    category: 'Media',
    format: 'PNG',
    size: '520 KB',
    date: 'जनवरी 2026',
    icon: ImageIcon,
    iconColor: '#6a1b9a',
  },
];

export default function DownloadsPage() {
  const { language } = useOutletContext();
  const isHi = language === 'hi';
  const data = isHi ? downloadsHi : downloadsEn;
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [activeTab, setActiveTab] = useState('ALL');

  const filteredData = activeTab === 'ALL'
    ? data
    : data.filter((item) => item.category === activeTab);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '60vh', pb: 6 }}>
      <PageHeader title={isHi ? 'डाउनलोड पोर्टल' : 'Downloads Portal'} />
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {/* Section title */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <CloudDownloadIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            {isHi ? 'आधिकारिक डाउनलोड एवं संसाधन' : 'Official Downloads & Resources'}
          </Typography>
        </Box>

        {/* Category Tabs */}
        <Paper
          elevation={0}
          sx={{
            mb: 4,
            borderRadius: 2,
            border: 1,
            borderColor: 'divider',
            bgcolor: 'background.paper',
          }}
        >
          <Tabs
            value={activeTab}
            onChange={(e, val) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            indicatorColor="primary"
            textColor="primary"
            sx={{ px: 1 }}
          >
            <Tab label={isHi ? 'सभी' : 'All Resources'} value="ALL" sx={{ fontWeight: 700 }} />
            <Tab label={isHi ? 'पाठ्यपुस्तकें' : 'Textbooks'} value="Textbooks" sx={{ fontWeight: 700 }} />
            <Tab label={isHi ? 'पाठ्यक्रम एवं CCE' : 'Syllabus & CCE'} value="Syllabus" sx={{ fontWeight: 700 }} />
            <Tab label={isHi ? 'प्रश्न बैंक' : 'Question Bank'} value="Question Bank" sx={{ fontWeight: 700 }} />
            <Tab label={isHi ? 'शिक्षक प्रशिक्षण' : 'Teacher Training'} value="Training" sx={{ fontWeight: 700 }} />
            <Tab label={isHi ? 'अनुसंधान जर्नल' : 'Research Journals'} value="Research" sx={{ fontWeight: 700 }} />
          </Tabs>
        </Paper>

        {/* Download Cards */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filteredData?.map?.((item, idx) => {
            const Icon = item.icon;
            return (
              <Paper
                key={idx}
                elevation={isDark ? 0 : 1}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                  p: 2.5,
                  borderRadius: 3,
                  border: 1,
                  borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'translateY(-2px)',
                    boxShadow: isDark
                      ? '0 4px 16px rgba(0,0,0,0.4)'
                      : '0 4px 16px rgba(0,0,0,0.08)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                  <Icon sx={{ color: item.iconColor, fontSize: 38, flexShrink: 0 }} />
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {item.title}
                      </Typography>
                      <Chip
                        label={item.category}
                        size="small"
                        sx={{ height: 18, fontSize: '0.65rem', fontWeight: 700 }}
                      />
                    </Box>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.84rem', mb: 0.8 }}>
                      {item.desc}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarMonthIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {item.date}
                        </Typography>
                      </Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        •  {item.size}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0 }}>
                  <Chip
                    label={item.format}
                    size="small"
                    sx={{
                      bgcolor: item.iconColor,
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '0.7rem',
                    }}
                  />
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: isDark ? 'rgba(43,108,176,0.15)' : 'rgba(43,108,176,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s',
                      '&:hover': {
                        bgcolor: 'primary.main',
                        color: '#fff',
                      },
                    }}
                  >
                    <DownloadIcon sx={{ fontSize: 20, color: 'primary.main' }} />
                  </Box>
                </Box>
              </Paper>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
