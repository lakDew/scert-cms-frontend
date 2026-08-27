import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { useTheme } from '@mui/material/styles';

// Predefined MUI Calendar imports
import { LocalizationProvider, DateCalendar, PickerDay } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

const deadlinesEn = [
  {
    title: 'Submission of Action Research Proposals',
    desc: 'Due date for submitting action research proposals by DIET faculty members for the academic session 2026-27 under SCERT Chhattisgarh guidelines.',
    date: 'July 31, 2026',
    daysLeft: '2 days',
    urgent: true,
  },
  {
    title: 'D.El.Ed. Application Form 141 Printout Copy',
    desc: 'Last date for submitting the print copy of Challan-cum-statement of D.El.Ed. entrance registration at regional coordinator DIET centers.',
    date: 'August 3, 2026',
    daysLeft: '5 days',
    urgent: false,
  },
  {
    title: 'NISHTHA 3.0 Batch 4 Enrollment Deadline',
    desc: 'Final enrollment and completion date for Block Resource Coordinators and primary teachers for NISHTHA pedagogical modules.',
    date: 'August 10, 2026',
    daysLeft: '12 days',
    urgent: false,
  },
];

const deadlinesHi = [
  {
    title: 'क्रियात्मक अनुसंधान प्रस्तावों का प्रस्तुतीकरण',
    desc: 'SCERT छत्तीसगढ़ दिशानिर्देशों के तहत शैक्षणिक सत्र 2026-27 के लिए DIET संकाय सदस्यों द्वारा क्रियात्मक अनुसंधान प्रस्ताव जमा करने की नियत तिथि।',
    date: '31 जुलाई, 2026',
    daysLeft: '2 दिन',
    urgent: true,
  },
  {
    title: 'D.El.Ed. आवेदन फॉर्म 141 प्रिंटआउट कॉपी',
    desc: 'क्षेत्रीय समन्वयक DIET केंद्रों पर D.El.Ed. प्रवेश पंजीकरण के चालान-सह-विवरण की प्रिंट कॉपी जमा करने की अंतिम तिथि।',
    date: '3 अगस्त, 2026',
    daysLeft: '5 दिन',
    urgent: false,
  },
  {
    title: 'निष्ठा 3.0 बैच 4 नामांकन की अंतिम तिथि',
    desc: 'ब्लॉक संसाधन समन्वयकों और प्राथमिक शिक्षकों के लिए निष्ठा शैक्षणिक मॉड्यूल के लिए अंतिम नामांकन और पूर्णता तिथि।',
    date: '10 अगस्त, 2026',
    daysLeft: '12 दिन',
    urgent: false,
  },
];

function CustomDay(props) {
  const { day, outsideCurrentMonth, ...other } = props;
  const dateStr = day.format('YYYY-MM-DD');

  const isToday = dateStr === '2026-07-29';
  const isDeadline = dateStr === '2026-07-31' || dateStr === '2026-08-03' || dateStr === '2026-08-10';

  return (
    <PickerDay
      {...other}
      day={day}
      outsideCurrentMonth={outsideCurrentMonth}
      sx={{
        ...(isToday && {
          bgcolor: 'primary.main',
          color: '#ffffff !important',
          '&:hover': {
            bgcolor: 'primary.dark',
          },
        }),
        ...(isDeadline && !outsideCurrentMonth && {
          border: '1.5px solid',
          borderColor: 'primary.main',
          bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(43,108,176,0.18)' : 'rgba(43,108,176,0.08)'),
          '&:hover': {
            bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(43,108,176,0.25)' : 'rgba(43,108,176,0.15)'),
          },
        }),
      }}
    />
  );
}

export default function Deadlines({ language }) {
  const isHi = language === 'hi';
  const data = isHi ? deadlinesHi : deadlinesEn;
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ bgcolor: 'background.default', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 1 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              bgcolor: isDark ? 'rgba(43,108,176,0.15)' : 'rgba(43,108,176,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CalendarMonthIcon sx={{ color: 'primary.main', fontSize: 24 }} />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {isHi ? 'महत्वपूर्ण समय सीमा' : 'Important Deadlines'}
          </Typography>
        </Box>
        <Typography
          variant="body1"
          sx={{ textAlign: 'center', color: 'text.secondary', mb: 5, fontSize: '0.95rem' }}
        >
          {isHi
            ? 'अपनी शैक्षणिक गतिविधियों और प्रस्तुतियाँ से अपडेट रहें'
            : 'Stay on top of your academic activities and submissions'}
        </Typography>

        {/* Two Column Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' },
            gap: 4,
            alignItems: 'start',
          }}
        >
          {/* Left Column: Deadlines list */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {data?.map?.((item, idx) => (
              <Box
                key={idx}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                  p: 2.5,
                  borderRadius: 3,
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'divider',
                  boxShadow: isDark
                    ? '0 2px 8px rgba(0,0,0,0.3)'
                    : '0 2px 8px rgba(0,0,0,0.03)',
                  transition: 'transform 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: isDark
                      ? '0 4px 16px rgba(0,0,0,0.5)'
                      : '0 4px 16px rgba(0,0,0,0.08)',
                  },
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: 'text.primary',
                      fontSize: '1rem',
                      mb: 0.8,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      mb: 1.5,
                      lineHeight: 1.5,
                      fontSize: '0.85rem',
                    }}
                  >
                    {item.desc}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                    <AccessTimeIcon sx={{ fontSize: 16 }} />
                    <Typography variant="caption" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
                      {item.date}
                    </Typography>
                  </Box>
                </Box>

                {/* Badge */}
                <Box
                  sx={{
                    minWidth: 70,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: item.urgent ? '#d32f2f' : 'secondary.main',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    px: 1,
                    flexShrink: 0,
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                  }}
                >
                  <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', lineHeight: 1 }}>
                    {item.daysLeft.split(' ')[0]}
                  </Typography>
                  <Typography sx={{ fontSize: '0.62rem', fontWeight: 600 }}>
                    {isHi ? (item.urgent ? 'दिन शेष' : 'दिन') : item.daysLeft.split(' ')[1]}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          {/* Right Column: Predefined MUI Calendar Widget */}
          <Paper
            elevation={4}
            sx={{
              p: 1.5,
              borderRadius: 3,
              border: 1,
              borderColor: 'primary.light',
              bgcolor: 'background.paper',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateCalendar
                defaultValue={dayjs('2026-07-29')}
                slots={{ day: CustomDay }}
                sx={{
                  width: '100%',
                  '& .MuiPickersCalendarHeader-root': {
                    color: 'primary.main',
                  },
                  '& .MuiDayCalendar-weekDayLabel': {
                    fontWeight: 700,
                    color: 'text.secondary',
                    fontSize: '0.8rem',
                  },
                  '& .MuiPickersYearSelection-root': {
                    color: 'text.primary',
                  },
                }}
              />
            </LocalizationProvider>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
