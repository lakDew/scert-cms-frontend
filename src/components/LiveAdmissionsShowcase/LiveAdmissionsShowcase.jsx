import React, { useEffect, useState } from 'react';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { API_BASE_URL } from '../../config/api';

export default function LiveAdmissionsShowcase({ language }) {
  const theme = useTheme();
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [selectedSubEventId, setSelectedSubEventId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/events`)
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok || !payload.success) throw new Error(payload.message || 'Unable to load events');
        setEvents(payload.data || []);
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  useEffect(() => {
    if (!events.length) return;
    const firstEvent = events[0];
    setSelectedEventId((currentId) => currentId || firstEvent.event_id);
    setSelectedSubEventId((currentId) => currentId || firstEvent.sub_events?.[0]?.sub_event_id || null);
  }, [events]);

  const selectedEvent = events.find((event) => event.event_id === selectedEventId) || null;
  const selectedSubEvent = selectedEvent?.sub_events?.find(
    (subEvent) => subEvent.sub_event_id === selectedSubEventId,
  ) || null;

  const selectEvent = (event) => {
    setSelectedEventId(event.event_id);
    setSelectedSubEventId(null);
  };

  return (
    <Box component="section" id="admissions-showcase" sx={{ py: { xs: 6, md: 9 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', mb: 1 }}>
            <FactCheckRoundedIcon sx={{ fontSize: 20 }} />
            <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: '0.12em' }}>
              Admissions &amp; examinations
            </Typography>
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, fontSize: { xs: '1.55rem', md: '2.15rem' } }}>
            Latest programme information
          </Typography>
          <Typography sx={{ mt: 1, color: 'text.secondary', maxWidth: 680 }}>
            Select a main event, choose an update, and view its official details and PDF.
          </Typography>
        </Box>

        {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}
        {!error && !events.length && <Typography color="text.secondary">No programme information is available yet.</Typography>}

        {!!events.length && (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '40% 60%' }, gap: { xs: 2, md: 3 }, alignItems: 'stretch' }}>
            <Box>
              <Typography sx={{ mb: 1.25, fontSize: '0.78rem', fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Main events
              </Typography>
              <Stack spacing={1.25}>
                {events.map((event) => {
                  const selected = selectedEventId === event.event_id;
                  return (
                    <Paper
                      key={event.event_id}
                      component="button"
                      type="button"
                      onClick={() => selectEvent(event)}
                      elevation={selected ? 3 : 0}
                      sx={{
                        width: '100%', p: 2, display: 'flex', alignItems: 'center', gap: 1.25, textAlign: 'left',
                        cursor: 'pointer', border: '1px solid', borderColor: selected ? 'primary.main' : 'divider',
                        borderLeft: `5px solid ${selected ? theme.palette.primary.main : 'transparent'}`,
                        bgcolor: selected ? 'rgba(25,118,168,0.07)' : 'background.paper', transition: 'all 0.2s ease',
                        '&:hover': { borderColor: 'primary.main', transform: 'translateX(3px)' },
                      }}
                    >
                      <Box sx={{ width: 42, height: 42, flexShrink: 0, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'rgba(25,118,168,0.1)', color: 'primary.main' }}>
                        <SchoolRoundedIcon />
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', lineHeight: 1.35 }}>{event.event_name}</Typography>
                        <Typography sx={{ mt: 0.4, fontSize: '0.75rem', color: 'text.secondary' }}>
                          {event.sub_events?.length || 0} updates available
                        </Typography>
                      </Box>
                      <ArrowForwardRoundedIcon sx={{ color: selected ? 'primary.main' : 'text.disabled', fontSize: 20 }} />
                    </Paper>
                  );
                })}
              </Stack>
            </Box>

            <Paper elevation={0} sx={{ minHeight: 390, overflow: 'hidden', border: '2px solid', borderColor: 'primary.main', borderRadius: 3, bgcolor: 'background.default' }}>
              {!selectedSubEvent ? (
                <>
                  <Box sx={{ px: { xs: 2, md: 3 }, py: 2.25, color: '#fff', background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)` }}>
                    <Typography sx={{ fontWeight: 800, lineHeight: 1.3 }}>{selectedEvent?.event_name}</Typography>
                    <Typography sx={{ mt: 0.35, fontSize: '0.78rem', opacity: 0.82 }}>Programme updates</Typography>
                  </Box>
                  <Box sx={{ p: { xs: 2, md: 2.5 } }}>
                    <Typography sx={{ mb: 1.25, fontSize: '0.78rem', fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Select an update
                    </Typography>
                    {!selectedEvent?.sub_events?.length && <Typography color="text.secondary">No updates are available for this event yet.</Typography>}
                    <Stack spacing={0.75}>
                      {selectedEvent?.sub_events?.map((subEvent) => (
                        <Box
                          key={subEvent.sub_event_id}
                          component="button"
                          type="button"
                          onClick={() => setSelectedSubEventId(subEvent.sub_event_id)}
                          sx={{
                            width: '100%', p: 1.5, display: 'flex', alignItems: 'center', gap: 1, textAlign: 'left',
                            cursor: 'pointer', border: 0, borderRadius: 1.5, color: 'text.primary', font: 'inherit',
                            bgcolor: 'transparent', transition: 'all 0.18s ease',
                            '&:hover': { bgcolor: 'rgba(25,118,168,0.08)', color: 'primary.main' },
                          }}
                        >
                          <Typography sx={{ flex: 1, fontSize: '0.86rem', lineHeight: 1.45, fontWeight: 700 }}>{subEvent.sub_event_name}</Typography>
                          <ArrowForwardRoundedIcon sx={{ fontSize: 18, color: 'text.disabled' }} />
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                </>
              ) : (
                <Box sx={{ minHeight: 390, p: { xs: 2, md: 3 }, display: 'flex', flexDirection: 'column' }}>
                  <Button size="small" startIcon={<ArrowBackRoundedIcon />} onClick={() => setSelectedSubEventId(null)} sx={{ alignSelf: 'flex-start', mb: 2 }}>
                    Back to updates
                  </Button>
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {selectedEvent?.event_name}
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 1, fontWeight: 800, lineHeight: 1.4 }}>{selectedSubEvent.sub_event_name}</Typography>
                  <Typography sx={{ mt: 2, p: 2, borderLeft: '4px solid', borderColor: 'primary.main', borderRadius: '0 8px 8px 0', color: 'text.secondary', bgcolor: 'rgba(25,118,168,0.06)', lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>
                    {selectedSubEvent.description}
                  </Typography>
                  <Button
                    variant="contained"
                    href={`${API_BASE_URL}${selectedSubEvent.pdf_url}`}
                    target="_blank"
                    rel="noreferrer"
                    startIcon={<PictureAsPdfOutlinedIcon />}
                    sx={{ alignSelf: 'flex-start', mt: 'auto', pt: 1.1, pb: 1.1 }}
                  >
                    View PDF
                  </Button>
                </Box>
              )}
            </Paper>
          </Box>
        )}
      </Container>
    </Box>
  );
}
