import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SearchIcon from '@mui/icons-material/Search';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';
import AdmissionProgrammeDialog from '../AdmissionNotices/AdmissionProgrammeDialog';

const menuData = [
  { label: 'Home', labelHi: 'होम', path: '/' },
  {
    label: 'About SCERT',
    labelHi: 'SCERT के बारे में',
    path: '/about',
    children: [
      {
        label: 'Introduction',
        labelHi: 'परिचय',
        subItems: [
          { label: 'History', labelHi: 'इतिहास' },
          { label: 'Vision & Mission', labelHi: 'दृष्टि एवं मिशन' },
          { label: 'Objectives', labelHi: 'उद्देश्य' },
        ],
      },
      {
        label: 'Administration',
        labelHi: 'प्रशासन',
        subItems: [
          { label: 'Director', labelHi: 'निदेशक' },
          { label: 'Officers', labelHi: 'अधिकारी' },
          { label: 'Organizational Structure', labelHi: 'संगठनात्मक संरचना' },
        ],
      },
      {
        label: 'Departments',
        labelHi: 'विभाग',
        subItems: [
          { label: 'Curriculum Wing', labelHi: 'पाठ्यक्रम शाखा' },
          { label: 'Training Wing', labelHi: 'प्रशिक्षण शाखा' },
          { label: 'Research Wing', labelHi: 'अनुसंधान शाखा' },
          { label: 'ICT Wing', labelHi: 'ICT शाखा' },
        ],
      },
      { label: 'RTI', labelHi: 'RTI' },
      { label: 'Achievements', labelHi: 'उपलब्धियाँ' },
    ],
  },
  {
    label: 'Admissions & examinations',
    labelHi: 'प्रवेश एवं परीक्षा',
    children: [
      {
        label: 'B.Ed. Departmental 2026–28',
        labelHi: 'बी.एड. विभागीय 2026–28',
        subItems: [
          {
            label: 'B.Ed. Departmental 2026–28 admission advertisement',
            labelHi: 'बी.एड. विभागीय 2026–28 में प्रवेश हेतु विज्ञापन',
            popupId: 'bed:0',
            isNew: true,
          },
          {
            label: 'Apply Online for B.Ed. Departmental 2026–28',
            labelHi: 'बी.एड. विभागीय 2026–28 हेतु ऑनलाइन आवेदन',
            popupId: 'bed:1',
            isNew: true,
          },
          {
            label: 'B.Ed. Departmental Selection Examination 2026',
            labelHi: 'बी.एड. विभागीय चयन परीक्षा 2026 से संबंधित सूचना',
            popupId: 'bed:2',
          },
        ],
      },
      {
        label: 'M.Ed. Departmental 2026–28',
        labelHi: 'एम.एड. विभागीय 2026–28',
        subItems: [
          {
            label: 'M.Ed. Departmental Selection Examination 2026 – Final Model Answer',
            labelHi: 'एम.एड. विभागीय चयन परीक्षा 2026 का अंतिम Model Answer',
            popupId: 'med-departmental:0',
            isNew: true,
          },
          {
            label: 'M.Ed. Departmental Model Answer – Objections',
            labelHi: 'एम.एड. विभागीय Model Answer दावा आपत्ति के लिए',
            popupId: 'med-departmental:1',
          },
          {
            label: 'M.Ed. Curriculum 2026 Selection Examination',
            labelHi: 'एम.एड. पाठ्यक्रम 2026 की चयन परीक्षा',
            popupId: 'med-departmental:2',
          },
          {
            label: 'M.Ed. Departmental / Direct Entry 2026–28 advertisement',
            labelHi: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन',
            popupId: 'med-departmental:3',
            isNew: true,
          },
          {
            label: 'Apply Online for M.Ed. Departmental 2026–28',
            labelHi: 'एम.एड. विभागीय 2026–28 हेतु ऑनलाइन आवेदन',
            popupId: 'med-departmental:4',
            isNew: true,
          },
        ],
      },
      {
        label: 'M.Ed. Direct Entry 2026–28',
        labelHi: 'एम.एड. सीधी भर्ती 2026–28',
        subItems: [
          {
            label: 'M.Ed. Departmental / Direct Entry 2026–28 advertisement',
            labelHi: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन',
            popupId: 'med-direct:0',
            isNew: true,
          },
          {
            label: 'M.Ed. Curriculum 2026 Selection Examination',
            labelHi: 'एम.एड. पाठ्यक्रम 2026 की चयन परीक्षा',
            popupId: 'med-direct:1',
          },
          {
            label: 'Apply Online for M.Ed. Pre Service (Direct Entry) 2026–28',
            labelHi: 'एम.एड. प्री-सर्विस (सीधी भर्ती) 2026–28 हेतु ऑनलाइन आवेदन',
            popupId: 'med-direct:2',
            isNew: true,
          },
        ],
      },
    ],
  },
  {
    label: 'Academics',
    labelHi: 'शिक्षाविद',
    children: [
      {
        label: 'Curriculum',
        labelHi: 'पाठ्यक्रम',
        subItems: [
          { label: 'Primary Level (1-5)', labelHi: 'प्राथमिक स्तर (1-5)' },
          { label: 'Upper Primary (6-8)', labelHi: 'उच्च प्राथमिक (6-8)' },
          { label: 'Secondary (9-10)', labelHi: 'माध्यमिक (9-10)' },
          { label: 'Higher Secondary (11-12)', labelHi: 'उच्चतर माध्यमिक (11-12)' },
        ],
      },
      {
        label: 'Textbooks',
        labelHi: 'पाठ्यपुस्तकें',
        subItems: [
          { label: 'Download Textbooks', labelHi: 'पाठ्यपुस्तकें डाउनलोड करें' },
          { label: 'Supplementary Material', labelHi: 'पूरक सामग्री' },
          { label: 'Teacher Handbooks', labelHi: 'शिक्षक पुस्तिका' },
        ],
      },
      {
        label: 'Assessment',
        labelHi: 'मूल्यांकन',
        subItems: [
          { label: 'CCE Guidelines', labelHi: 'CCE दिशानिर्देश' },
          { label: 'Question Banks', labelHi: 'प्रश्न बैंक' },
          { label: 'Model Papers', labelHi: 'मॉडल पेपर' },
        ],
      },
      { label: 'NEP 2020 Implementation', labelHi: 'NEP 2020 कार्यान्वयन' },
      { label: 'Research Publications', labelHi: 'शोध प्रकाशन' },
    ],
  },
  {
    label: 'Training Programs',
    labelHi: 'प्रशिक्षण कार्यक्रम',
    children: [
      {
        label: 'In-Service Training',
        labelHi: 'सेवाकालीन प्रशिक्षण',
        subItems: [
          { label: 'NISHTHA', labelHi: 'निष्ठा' },
          { label: 'BRC/CRC Training', labelHi: 'BRC/CRC प्रशिक्षण' },
          { label: 'Subject-wise Training', labelHi: 'विषयवार प्रशिक्षण' },
        ],
      },
      {
        label: 'Pre-Service Training',
        labelHi: 'सेवा पूर्व प्रशिक्षण',
        subItems: [
          { label: 'B.Ed. Program', labelHi: 'B.Ed. कार्यक्रम' },
          { label: 'D.El.Ed. Program', labelHi: 'D.El.Ed. कार्यक्रम' },
          { label: 'Affiliated Institutions', labelHi: 'संबद्ध संस्थान' },
        ],
      },
      {
        label: 'Online Training',
        labelHi: 'ऑनलाइन प्रशिक्षण',
        subItems: [
          { label: 'DIKSHA Portal', labelHi: 'दीक्षा पोर्टल' },
          { label: 'Webinar Schedule', labelHi: 'वेबिनार शेड्यूल' },
          { label: 'E-Content', labelHi: 'ई-कंटेंट' },
        ],
      },
      { label: 'Training Calendar', labelHi: 'प्रशिक्षण कैलेंडर' },
    ],
  },
  {
    label: 'Resources',
    labelHi: 'संसाधन',
    children: [
      {
        label: 'Digital Resources',
        labelHi: 'डिजिटल संसाधन',
        subItems: [
          { label: 'E-Library', labelHi: 'ई-लाइब्रेरी' },
          { label: 'Video Lessons', labelHi: 'वीडियो पाठ' },
          { label: 'Interactive Content', labelHi: 'इंटरैक्टिव सामग्री' },
        ],
      },
      {
        label: 'Publications',
        labelHi: 'प्रकाशन',
        subItems: [
          { label: 'Journals', labelHi: 'पत्रिकाएँ' },
          { label: 'Reports', labelHi: 'रिपोर्ट' },
          { label: 'Newsletters', labelHi: 'न्यूज़लेटर' },
        ],
      },
      { label: 'Photo Gallery', labelHi: 'फोटो गैलरी' },
      { label: 'Video Gallery', labelHi: 'वीडियो गैलरी' },
    ],
  },
  { label: 'Downloads', labelHi: 'डाउनलोड', path: '/downloads' },
  { label: 'Deadlines', labelHi: 'समय सीमा', path: '/deadlines' },
  { label: 'Contact', labelHi: 'संपर्क', path: '/contact' },
];

export default function Navbar({ language }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [activeChild, setActiveChild] = useState(null);
  const [admissionPopup, setAdmissionPopup] = useState(null);
  const closeTimer = useRef(null);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();

  const handleMenuEnter = (index) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(index);
    setActiveChild(null);
  };

  const handleMenuLeave = () => {
    closeTimer.current = setTimeout(() => {
      setOpenMenu(null);
      setActiveChild(null);
    }, 150);
  };

  const handleDropdownEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const handleChildEnter = (childIndex) => {
    setActiveChild(childIndex);
  };

  const handleChildClick = (child) => {
    if (!child.popupId) return;
    setAdmissionPopup(child.popupId);
    setOpenMenu(null);
    setActiveChild(null);
  };

  const handleSubItemClick = (subItem) => {
    if (!subItem.popupId) return;
    setAdmissionPopup(subItem.popupId);
    setOpenMenu(null);
    setActiveChild(null);
  };

  const handleNavClick = (item) => {
    if (item.path) {
      navigate(item.path);
      setOpenMenu(null);
      setActiveChild(null);
    }
  };

  const isHi = language === 'hi';

  /* Navbar bg: primary.dark in light, slightly lighter in dark */
  const navBg = isDark ? '#1e293b' : theme.palette.primary.dark;
  const navHoverBg = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.12)';
  const navActiveBg = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.18)';

  return (
    <Box sx={{ position: 'relative', bgcolor: navBg, zIndex: 1200 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: 1280,
          mx: 'auto',
          px: { xs: 1, md: 2 },
        }}
      >
        {/* Nav Items */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {menuData?.filter?.((item) => item.label !== 'Admissions & examinations')?.map?.((item, idx) => (
            <Box
              key={idx}
              onMouseEnter={() => item.children && handleMenuEnter(idx)}
              onMouseLeave={handleMenuLeave}
              sx={{ position: 'relative' }}
            >
              {/* Nav link text */}
              <Box
                onClick={() => handleNavClick(item)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.3,
                  px: { xs: 1, md: 1.8 },
                  py: 1.3,
                  color: '#ffffff',
                  cursor: 'pointer',
                  fontSize: { xs: '0.75rem', md: '0.88rem' },
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  transition: 'background-color 0.2s',
                  bgcolor: openMenu === idx ? navActiveBg : 'transparent',
                  '&:hover': { bgcolor: navHoverBg },
                }}
              >
                {isHi ? item.labelHi : item.label}
                {item.children && (
                  <KeyboardArrowDownIcon
                    sx={{
                      fontSize: 18,
                      transition: 'transform 0.2s',
                      transform: openMenu === idx ? 'rotate(180deg)' : 'rotate(0)',
                    }}
                  />
                )}
              </Box>

              {/* ─── Dropdown panel (positioned below THIS menu item) ─── */}
              {openMenu === idx && item.children && (
                <Paper
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleMenuLeave}
                  elevation={8}
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    display: 'flex',
                    minWidth: 260,
                    zIndex: 1300,
                    borderRadius: '0 0 8px 8px',
                    overflow: 'visible',
                    animation: 'fadeIn 0.15s ease-out',
                    bgcolor: 'background.paper',
                  }}
                >
                  {/* Left panel: categories */}
                  <Box
                    sx={{
                      minWidth: 250,
                      maxWidth: 290,
                      bgcolor: 'background.paper',
                      borderRight: 1,
                      borderColor: 'divider',
                    }}
                  >
                    {item.children?.map?.((child, cIdx) => (
                      <Box
                        key={cIdx}
                        onMouseEnter={() => child.subItems && handleChildEnter(cIdx)}
                        onClick={() => handleChildClick(child)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          px: 2.5,
                          py: 1.4,
                          cursor: 'pointer',
                          color: activeChild === cIdx ? 'primary.main' : 'text.primary',
                          fontWeight: activeChild === cIdx ? 600 : 400,
                          bgcolor:
                            activeChild === cIdx
                              ? isDark
                                ? 'rgba(43,108,176,0.15)'
                                : 'rgba(43,108,176,0.08)'
                              : 'transparent',
                          borderLeft: '3px solid',
                          borderLeftColor:
                            activeChild === cIdx ? 'primary.main' : 'transparent',
                          transition: 'all 0.15s ease',
                          '&:hover': {
                            bgcolor: isDark
                              ? 'rgba(43,108,176,0.15)'
                              : 'rgba(43,108,176,0.08)',
                            color: 'primary.main',
                            fontWeight: 600,
                            borderLeftColor: 'primary.main',
                          },
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{ fontSize: '0.88rem', fontWeight: 'inherit', color: 'inherit' }}
                        >
                          {isHi ? child.labelHi : child.label}
                        </Typography>
                        {child.subItems && (
                          <ChevronRightIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                        )}
                      </Box>
                    ))}
                  </Box>

                  {/* Right panel: sub-items */}
                  {activeChild !== null && item.children[activeChild]?.subItems && (
                    <Box
                      sx={{
                        minWidth: 240,
                        bgcolor: isDark ? 'rgba(30,41,59,0.98)' : '#f8fafc',
                        py: 1,
                        animation: 'slideIn 0.15s ease-out',
                        borderLeft: 1,
                        borderColor: 'divider',
                      }}
                    >
                      {item.children[activeChild].subItems?.map?.((sub, sIdx) => (
                        <Box
                          key={sIdx}
                          onClick={() => handleSubItemClick(sub)}
                          sx={{
                            px: 2.5,
                            py: 1.2,
                            cursor: 'pointer',
                            color: 'text.secondary',
                            transition: 'all 0.12s ease',
                            '&:hover': {
                              color: 'primary.main',
                              bgcolor: isDark
                                ? 'rgba(43,108,176,0.12)'
                                : 'rgba(43,108,176,0.06)',
                              pl: 3,
                            },
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                            <Typography variant="body2" sx={{ fontSize: '0.86rem' }}>
                              {isHi ? sub.labelHi : sub.label}
                            </Typography>
                            {sub.isNew && (
                              <Chip
                                label="NEW"
                                size="small"
                                sx={{ height: 18, fontSize: '0.58rem', fontWeight: 800, color: '#c2410c', bgcolor: '#fff1e8' }}
                              />
                            )}
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Paper>
              )}
            </Box>
          ))}
        </Box>

        {/* Search Icon */}
        <IconButton
          sx={{
            bgcolor: 'secondary.main',
            color: 'secondary.contrastText',
            borderRadius: 0,
            px: 1.5,
            py: 1.3,
            '&:hover': { bgcolor: 'secondary.dark' },
          }}
        >
          <SearchIcon />
        </IconButton>
      </Box>
      <AdmissionProgrammeDialog
        programmeId={admissionPopup}
        language={language}
        onClose={() => setAdmissionPopup(null)}
      />
    </Box>
  );
}
