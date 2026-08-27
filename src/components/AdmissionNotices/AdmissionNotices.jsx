import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ExpandLessRoundedIcon from '@mui/icons-material/ExpandLessRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';

const programmes = [
  {
    id: 'bed',
    shortLabel: 'B.Ed. Departmental 26–28',
    title: 'बी.एड. विभागीय 2026–28 में प्रवेश हेतु विज्ञापन',
    accent: '#8f1d14',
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
  {
    id: 'med-departmental',
    shortLabel: 'M.Ed. Departmental 2026–28',
    title: 'एम.एड. विभागीय 2026–28 में प्रवेश हेतु विज्ञापन',
    accent: '#a53b24',
    notices: [
      { title: 'एम. एड. (विभागीय) चयन परीक्षा 2026 का अंतिम Model Answer', isNew: true },
      {
        title: 'एम. एड. (विभागीय) चयन परीक्षा 2026 का Model Answer दावा आपत्ति के लिए',
        detail: 'परीक्षा दिवस 21/07/2026 • दावा आपत्ति अंतिम तिथि 27/07/2026',
      },
      {
        title: 'एम.एड. पाठ्यक्रम 2026 (विभागीय एवं सीधी भर्ती) की चयन परीक्षा',
        detail: 'चयन परीक्षा दिनांक 21/07/2026 को आयोजित होगी।',
      },
      { title: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन', isNew: true },
      {
        title: 'Apply Online for M.Ed. Departmental 2026–28',
        detail: 'पंजीयन दिनांक 15/04/2026 को 3.00 बजे से प्रारंभ होगा।',
        isNew: true,
      },
    ],
  },
  {
    id: 'med-direct',
    shortLabel: 'M.Ed. Direct Entry 2026–28',
    title: 'एम.एड. प्री-सर्विस (सीधी भर्ती) 2026–28',
    accent: '#c15b2d',
    notices: [
      { title: 'एम.एड. विभागीय / सीधी भर्ती 2026–28 में प्रवेश हेतु विज्ञापन', isNew: true },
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
];

export default function AdmissionNotices({ language }) {
  const [selectedId, setSelectedId] = useState(programmes[0].id);
  const [expandedNotice, setExpandedNotice] = useState(null);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const isHi = language === 'hi';
  const selectedIndex = programmes.findIndex((programme) => programme.id === selectedId);
  const selected = programmes.find((programme) => programme.id === selectedId) || programmes[0];

  const handleProgrammeChange = (event, value) => {
    const nextId = typeof value === 'string' ? value : event.target.value;
    setSelectedId(nextId);
    setExpandedNotice(null);
  };

  const handleProgrammeSelect = (id) => {
    setSelectedId(id);
    setExpandedNotice(null);
    setMenuAnchor(null);
    setDialogOpen(true);
  };

  return (
    <Box
      component="section"
      id="admission-notices"
      sx={{
        py: { xs: 5, md: 8 },
        bgcolor: 'background.default',
        scrollMarginTop: 130,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 3, md: 4 }, textAlign: 'center' }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.12em' }}
          >
            {isHi ? 'प्रवेश एवं परीक्षा सूचना' : 'Admissions & examinations'}
          </Typography>
          <Typography
            variant="h4"
            sx={{
              mt: 0.5,
              fontWeight: 800,
              color: 'text.primary',
              fontSize: { xs: '1.55rem', md: '2.1rem' },
            }}
          >
            {isHi ? 'बी.एड. / एम.एड. 2026–28' : 'B.Ed. / M.Ed. 2026–28'}
          </Typography>
          <Typography sx={{ mt: 1, color: 'text.secondary', maxWidth: 650, mx: 'auto' }}>
            {isHi
              ? 'कार्यक्रम चुनें और संबंधित विज्ञापन, परीक्षा एवं ऑनलाइन आवेदन की जानकारी इसी पृष्ठ पर देखें।'
              : 'Choose a programme to view its advertisements, examination updates and online application information right here.'}
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            bgcolor: 'background.paper',
            overflow: 'hidden',
          }}
        >
          <Button
            fullWidth
            onClick={(event) => setMenuAnchor(event.currentTarget)}
            aria-haspopup="menu"
            aria-expanded={Boolean(menuAnchor)}
            endIcon={<ExpandMoreRoundedIcon />}
            sx={{
              justifyContent: 'space-between',
              textAlign: 'left',
              px: { xs: 2, md: 3 },
              py: 1.5,
              color: 'text.primary',
              '&:hover': { bgcolor: 'action.hover' },
              '& .MuiButton-endIcon': { color: selected.accent },
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                {isHi ? 'प्रवेश एवं परीक्षा सूचना' : 'Admissions & examinations'}
              </Typography>
              <Typography sx={{ mt: 0.35, color: 'text.secondary', fontSize: '0.78rem' }}>
                {selected.shortLabel}
              </Typography>
            </Box>
          </Button>
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
            MenuListProps={{ 'aria-label': 'Admission programmes' }}
            PaperProps={{ sx: { minWidth: { xs: 280, md: 420 }, maxWidth: 'calc(100vw - 32px)' } }}
          >
            {programmes.map((programme) => (
              <MenuItem
                key={programme.id}
                selected={programme.id === selected.id}
                onClick={() => handleProgrammeSelect(programme.id)}
                sx={{ py: 1.4, whiteSpace: 'normal', fontWeight: 700 }}
              >
                {programme.shortLabel}
              </MenuItem>
            ))}
          </Menu>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            display: 'none',
            p: { xs: 1.5, md: 2 },
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            bgcolor: 'background.paper',
          }}
        >
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <Typography sx={{ mb: 1, fontSize: '0.8rem', fontWeight: 700, color: 'text.secondary' }}>
              {isHi ? 'कार्यक्रम चुनें' : 'Select programme'}
            </Typography>
            <FormControl fullWidth size="small">
              <Select
                value={selectedId}
                onChange={(event) => handleProgrammeChange(event)}
                inputProps={{ 'aria-label': 'Select programme' }}
                sx={{ fontWeight: 700 }}
              >
                {programmes.map((programme) => (
                  <MenuItem key={programme.id} value={programme.id}>
                    {programme.shortLabel}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Tabs
            value={selectedIndex}
            onChange={(event, index) => handleProgrammeChange(event, programmes[index].id)}
            variant="fullWidth"
            aria-label="Admission programmes"
            sx={{
              display: { xs: 'none', md: 'flex' },
              minHeight: 52,
              '& .MuiTabs-indicator': { height: 3, borderRadius: 2, bgcolor: selected.accent },
              '& .MuiTab-root': {
                minHeight: 52,
                color: 'text.secondary',
                fontWeight: 700,
                fontSize: '0.85rem',
              },
              '& .Mui-selected': { color: `${selected.accent} !important` },
            }}
          >
            {programmes.map((programme) => (
              <Tab key={programme.id} label={programme.shortLabel} />
            ))}
          </Tabs>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            mt: 2,
            overflow: 'hidden',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            bgcolor: 'background.paper',
          }}
        >
          <Box
            sx={{
              px: { xs: 2, md: 3 },
              py: 2,
              color: '#fff',
              bgcolor: selected.accent,
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
            }}
          >
            <CampaignRoundedIcon />
            <Box>
              <Typography sx={{ fontWeight: 800, lineHeight: 1.25 }}>
                {isHi ? 'परिपत्र / आदेश / पत्र' : 'Circulars / Orders / Letters'}
              </Typography>
              <Typography sx={{ fontSize: '0.76rem', opacity: 0.82, mt: 0.25 }}>
                {selected.title}
              </Typography>
            </Box>
          </Box>

          <Stack divider={<Divider flexItem />}>
            {selected.notices.map((notice, index) => {
              const noticeId = `${selected.id}-${index}`;
              const isExpanded = expandedNotice === noticeId;

              return (
                <Box key={noticeId}>
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setExpandedNotice(isExpanded ? null : noticeId)}
                    aria-expanded={isExpanded}
                    sx={{
                      width: '100%',
                      px: { xs: 2, md: 3 },
                      py: { xs: 1.7, md: 2 },
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1.25,
                      textAlign: 'left',
                      color: 'inherit',
                      bgcolor: 'transparent',
                      border: 0,
                      font: 'inherit',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease',
                      '&:hover': { bgcolor: 'action.hover' },
                      '&:focus-visible': {
                        outline: `3px solid ${selected.accent}55`,
                        outlineOffset: -3,
                      },
                    }}
                  >
                    <CheckCircleRoundedIcon sx={{ color: selected.accent, fontSize: 20, mt: 0.15, flexShrink: 0 }} />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 700, lineHeight: 1.5, color: 'text.primary' }}>
                        {notice.title}
                        {notice.isNew && (
                          <Chip
                            label="NEW"
                            size="small"
                            sx={{
                              ml: 1,
                              height: 19,
                              verticalAlign: 'middle',
                              bgcolor: '#fff1e8',
                              color: '#c2410c',
                              fontWeight: 800,
                              fontSize: '0.62rem',
                            }}
                          />
                        )}
                      </Typography>
                      {!isExpanded && notice.detail && (
                        <Typography sx={{ mt: 0.35, fontSize: '0.86rem', color: 'text.secondary' }}>
                          {notice.detail}
                        </Typography>
                      )}
                    </Box>
                    {isExpanded ? (
                      <ExpandLessRoundedIcon sx={{ color: selected.accent, fontSize: 22, mt: 0.1, flexShrink: 0 }} />
                    ) : (
                      <ExpandMoreRoundedIcon sx={{ color: 'text.disabled', fontSize: 22, mt: 0.1, flexShrink: 0 }} />
                    )}
                  </Box>

                  <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                    <Box
                      sx={{
                        mx: { xs: 2, md: 3 },
                        mb: { xs: 1.7, md: 2 },
                        px: { xs: 1.5, md: 2 },
                        py: 1.5,
                        borderLeft: `3px solid ${selected.accent}`,
                        borderRadius: '0 8px 8px 0',
                        bgcolor: `${selected.accent}0d`,
                      }}
                    >
                      <Typography sx={{ fontWeight: 800, color: selected.accent, fontSize: '0.9rem' }}>
                        {isHi ? 'विस्तृत जानकारी' : 'Details'}
                      </Typography>
                      <Typography sx={{ mt: 0.5, color: 'text.secondary', fontSize: '0.88rem', lineHeight: 1.65 }}>
                        {notice.detail ||
                          (isHi
                            ? 'इस सूचना से संबंधित विस्तृत जानकारी यहां उपलब्ध है।'
                            : 'Detailed information for this notice is available here.')}
                      </Typography>
                    </Box>
                  </Collapse>
                </Box>
              );
            })}
          </Stack>
        </Paper>

        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          fullWidth
          maxWidth="md"
          aria-labelledby="admission-dialog-title"
        >
          <DialogTitle
            id="admission-dialog-title"
            sx={{
              pr: 7,
              color: '#fff',
              bgcolor: selected.accent,
              fontWeight: 800,
            }}
          >
            {selected.shortLabel}
            <IconButton
              aria-label="Close programme information"
              onClick={() => setDialogOpen(false)}
              sx={{ position: 'absolute', right: 12, top: 10, color: '#fff' }}
            >
              <CloseRoundedIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers sx={{ p: { xs: 1.5, md: 3 } }}>
            <Typography sx={{ mb: 2, color: 'text.secondary' }}>
              {selected.title}
            </Typography>
            <Stack divider={<Divider flexItem />}>
              {selected.notices.map((notice, index) => {
                const noticeId = `${selected.id}-${index}`;
                const isExpanded = expandedNotice === noticeId;

                return (
                  <Box key={`dialog-${noticeId}`}>
                    <Box
                      component="button"
                      type="button"
                      onClick={() => setExpandedNotice(isExpanded ? null : noticeId)}
                      aria-expanded={isExpanded}
                      sx={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1,
                        py: 1.5,
                        textAlign: 'left',
                        bgcolor: 'transparent',
                        border: 0,
                        color: 'inherit',
                        font: 'inherit',
                        cursor: 'pointer',
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                    >
                      <CheckCircleRoundedIcon sx={{ color: selected.accent, mt: 0.2, fontSize: 19 }} />
                      <Typography sx={{ flex: 1, fontWeight: 700, lineHeight: 1.5, color: 'text.primary' }}>
                        {notice.title}
                        {notice.isNew && (
                          <Chip label="NEW" size="small" sx={{ ml: 1, height: 19, fontSize: '0.62rem', fontWeight: 800 }} />
                        )}
                      </Typography>
                      {isExpanded ? <ExpandLessRoundedIcon sx={{ color: selected.accent }} /> : <ExpandMoreRoundedIcon />}
                    </Box>
                    <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                      <Box sx={{ mb: 1.5, ml: 3.5, p: 1.5, borderLeft: `3px solid ${selected.accent}`, bgcolor: `${selected.accent}0d` }}>
                        <Typography sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                          {notice.detail || (isHi ? 'इस सूचना से संबंधित विस्तृत जानकारी यहां उपलब्ध है।' : 'Detailed information for this notice is available here.')}
                        </Typography>
                      </Box>
                    </Collapse>
                  </Box>
                );
              })}
            </Stack>
          </DialogContent>
        </Dialog>
      </Container>
    </Box>
  );
}
