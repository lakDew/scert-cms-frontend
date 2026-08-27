import React from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useTheme } from '@mui/material/styles';

const popupData = {
  bed: {
    label: 'B.Ed. Departmental 2026–28',
    title: 'बी.एड. विभागीय 2026–28 में प्रवेश हेतु विज्ञापन',
    notices: [
      {
        title: 'बी.एड. विभागीय 2026–28 में प्रवेश हेतु विज्ञापन',
        detail: 'बी.एड. विभागीय 2026–28 में प्रवेश के लिए विज्ञापन जारी किया गया है।',
        isNew: true,
      },
      {
        title: 'Apply Online for B.Ed. Departmental 2026–28',
        detail: 'पंजीयन दिनांक 15/04/2026 को 3.00 बजे से प्रारंभ होगा।',
        isNew: true,
      },
      {
        title: 'बी.एड. विभागीय चयन परीक्षा 2026 से संबंधित सूचना',
        detail: 'प्रवेश प्रक्रिया, परीक्षा कार्यक्रम और आवश्यक दस्तावेजों की जानकारी।',
      },
    ],
  },
  'med-departmental': {
    label: 'M.Ed. Departmental 2026–28',
    title: 'एम.एड. विभागीय 2026–28 में प्रवेश हेतु विज्ञापन',
    notices: [
      {
        title: 'एम. एड. (विभागीय) चयन परीक्षा 2026 का अंतिम Model Answer',
        detail: 'एम.एड. विभागीय चयन परीक्षा 2026 का अंतिम Model Answer यहां देखें।',
        isNew: true,
      },
      {
        title: 'एम. एड. (विभागीय) चयन परीक्षा 2026 का Model Answer दावा आपत्ति के लिए',
        detail: 'परीक्षा दिवस 21/07/2026 • दावा आपत्ति अंतिम तिथि 27/07/2026।',
      },
      {
        title: 'एम.एड. पाठ्यक्रम 2026 (विभागीय एवं सीधी भर्ती) की चयन परीक्षा',
        detail: 'चयन परीक्षा दिनांक 21/07/2026 को आयोजित होगी।',
      },
      {
        title: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन',
        detail: 'एम.एड. विभागीय और सीधी भर्ती के लिए प्रवेश विज्ञापन।',
        isNew: true,
      },
      {
        title: 'Apply Online for M.Ed. Departmental 2026–28',
        detail: 'पंजीयन दिनांक 15/04/2026 को 3.00 बजे से प्रारंभ होगा।',
        isNew: true,
      },
    ],
  },
  'med-direct': {
    label: 'M.Ed. Direct Entry 2026–28',
    title: 'एम.एड. प्री-सर्विस (सीधी भर्ती) 2026–28',
    notices: [
      {
        title: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन',
        detail: 'एम.एड. प्री-सर्विस (सीधी भर्ती) प्रवेश विज्ञापन।',
        isNew: true,
      },
      {
        title: 'एम.एड. पाठ्यक्रम 2026 (विभागीय एवं सीधी भर्ती) की चयन परीक्षा',
        detail: 'चयन परीक्षा दिनांक 21/07/2026 को आयोजित होगी।',
      },
      {
        title: 'Apply Online for M.Ed. Pre Service (Direct Entry) 2026–28',
        detail: 'पंजीयन दिनांक 15/04/2026 को 3.00 बजे से प्रारंभ होगा।',
        isNew: true,
      },
    ],
  },
};

export default function AdmissionProgrammeDialog({ programmeId, language, onClose }) {
  const theme = useTheme();
  const [programmeKey, noticeIndexValue] = programmeId ? programmeId.split(':') : [];
  const programme = programmeKey ? popupData[programmeKey] : null;
  const noticeIndex = noticeIndexValue === undefined ? null : Number(noticeIndexValue);
  const notices = programme
    ? noticeIndex === null
      ? programme.notices
      : [programme.notices[noticeIndex]].filter(Boolean)
    : [];
  const isHi = language === 'hi';
  const accent = theme.palette.primary.main;

  if (!programme) return null;

  return (
    <Dialog open={Boolean(programmeId)} onClose={onClose} fullWidth maxWidth="md" aria-labelledby="admission-programme-title">
      <DialogTitle
        id="admission-programme-title"
        sx={{ pr: 7, color: 'primary.contrastText', bgcolor: 'primary.main', fontWeight: 800 }}
      >
        {programme.label}
        <IconButton aria-label="Close programme information" onClick={onClose} sx={{ position: 'absolute', right: 12, top: 10, color: 'primary.contrastText' }}>
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ p: { xs: 1.5, md: 3 } }}>
        <Typography sx={{ mb: 2, color: 'text.secondary', fontWeight: 700 }}>
          {isHi ? programme.title : 'Circulars / Orders / Letters'}
        </Typography>
        <Box>
          {notices.map((notice, index) => (
            <Box
              key={notice.title}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.25,
                py: 2,
                borderBottom: index < notices.length - 1 ? '1px solid' : 0,
                borderColor: 'divider',
              }}
            >
              <CheckCircleRoundedIcon sx={{ color: accent, mt: 0.2, fontSize: 20, flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontWeight: 800, lineHeight: 1.5, color: 'text.primary' }}>
                  {notice.title}
                  {notice.isNew && (
                    <Chip
                      label="NEW"
                      size="small"
                      sx={{ ml: 1, height: 19, fontSize: '0.62rem', fontWeight: 800, color: 'secondary.dark', bgcolor: 'rgba(217,119,6,0.12)' }}
                    />
                  )}
                </Typography>
                <Box sx={{ mt: 1, px: 1.5, py: 1.25, borderLeft: `3px solid ${accent}`, bgcolor: theme.palette.mode === 'dark' ? 'rgba(99,179,237,0.12)' : 'rgba(43,108,176,0.08)' }}>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                    {notice.detail}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
