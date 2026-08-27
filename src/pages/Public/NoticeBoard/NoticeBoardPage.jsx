import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { useTheme } from '@mui/material/styles';
import PageHeader from '../../../components/PageHeader/PageHeader';

const noticesEn = [
  {
    id: 1,
    date: '29 Jul 2026',
    title: 'Revised schedule for D.El.Ed. Entrance Examination 2026',
    category: 'Examination',
  },
  {
    id: 2,
    date: '27 Jul 2026',
    title: 'Notice regarding submission of Action Research proposals by DIET faculty',
    category: 'Academic',
  },
  {
    id: 3,
    date: '25 Jul 2026',
    title: 'Invitation for State Level Science Exhibition 2026 — District selections',
    category: 'Event',
  },
  {
    id: 4,
    date: '22 Jul 2026',
    title: 'NISHTHA 3.0 Batch 4 online training module — enrollment instructions',
    category: 'Training',
  },
  {
    id: 5,
    date: '20 Jul 2026',
    title: 'Circular regarding implementation of NEP 2020 Foundational Stage guidelines',
    category: 'Circular',
  },
];

const noticesHi = [
  {
    id: 1,
    date: '29 जुलाई 2026',
    title: 'D.El.Ed. प्रवेश परीक्षा 2026 का संशोधित कार्यक्रम',
    category: 'परीक्षा',
  },
  {
    id: 2,
    date: '27 जुलाई 2026',
    title: 'DIET संकाय द्वारा क्रियात्मक अनुसंधान प्रस्तावों के प्रस्तुतीकरण के संबंध में सूचना',
    category: 'शैक्षणिक',
  },
  {
    id: 3,
    date: '25 जुलाई 2026',
    title: 'राज्य स्तरीय विज्ञान प्रदर्शनी 2026 — जिला चयन के लिए आमंत्रण',
    category: 'आयोजन',
  },
  {
    id: 4,
    date: '22 जुलाई 2026',
    title: 'निष्ठा 3.0 बैच 4 ऑनलाइन प्रशिक्षण मॉड्यूल — नामांकन निर्देश',
    category: 'प्रशिक्षण',
  },
  {
    id: 5,
    date: '20 जुलाई 2026',
    title: 'NEP 2020 बुनियादी चरण दिशानिर्देशों के कार्यान्वयन के संबंध में परिपत्र',
    category: 'परिपत्र',
  },
];

export default function NoticeBoardPage() {
  const { language } = useOutletContext();
  const isHi = language === 'hi';
  const data = isHi ? noticesHi : noticesEn;
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '60vh' }}>
      <PageHeader title={isHi ? 'सूचना पट्ट' : 'Notice Board'} />
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        {/* Icon heading */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
          <AssignmentIcon sx={{ color: 'primary.main', fontSize: 28 }} />
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {isHi ? 'नवीनतम सूचनाएँ' : 'Latest Notices'}
          </Typography>
        </Box>

        <TableContainer
          component={Paper}
          elevation={isDark ? 0 : 2}
          sx={{
            borderRadius: 3,
            border: 1,
            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
          }}
        >
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: isDark ? 'rgba(43,108,176,0.15)' : 'rgba(43,108,176,0.08)',
                }}
              >
                <TableCell sx={{ fontWeight: 700, color: 'primary.main', width: 60 }}>
                  #
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {isHi ? 'तिथि' : 'Date'}
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {isHi ? 'विवरण' : 'Description'}
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {isHi ? 'श्रेणी' : 'Category'}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.map?.((notice) => (
                <TableRow
                  key={notice.id}
                  sx={{
                    cursor: 'pointer',
                    transition: 'background-color 0.15s',
                    '&:hover': {
                      bgcolor: isDark
                        ? 'rgba(43,108,176,0.08)'
                        : 'rgba(43,108,176,0.04)',
                    },
                  }}
                >
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>
                    {notice.id}
                  </TableCell>
                  <TableCell
                    sx={{
                      whiteSpace: 'nowrap',
                      fontWeight: 500,
                      color: 'text.secondary',
                      fontSize: '0.85rem',
                    }}
                  >
                    {notice.date}
                  </TableCell>
                  <TableCell sx={{ color: 'text.primary', fontWeight: 500 }}>
                    {notice.title}
                  </TableCell>
                  <TableCell>
                    <Box
                      sx={{
                        display: 'inline-block',
                        px: 1.5,
                        py: 0.4,
                        borderRadius: 1,
                        bgcolor: 'primary.main',
                        color: '#fff',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    >
                      {notice.category}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
}
