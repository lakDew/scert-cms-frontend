import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import { API_BASE_URL } from '../../config/api';
import { readSession } from '../../config/auth';

export default function EventManagementWorkspace({ role }) {
  const session = useMemo(readSession, []);
  const isSuperAdmin = role === 'superadmin';
  const canManageMainEvents = role === 'superadmin' || role === 'admin';
  const canReviewSubEvents = role === 'superadmin' || role === 'admin';
  const canSubmitSubEvents = role === 'webuser';
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [mainEventName, setMainEventName] = useState('');
  const [subEvent, setSubEvent] = useState({ eventId: '', name: '', description: '', file: null });
  const [editingEventId, setEditingEventId] = useState(null);
  const [editingEventName, setEditingEventName] = useState('');
  const [editingSub, setEditingSub] = useState(null);

  const request = useCallback(async (path, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        Authorization: `Bearer ${session.token}`,
        ...(options.headers || {}),
      },
    });
    const payload = await response.json();
    if (!response.ok || !payload.success) throw new Error(payload.message || 'Request failed');
    return payload.data;
  }, [session.token]);

  const loadEvents = useCallback(async () => {
    try {
      setError('');
      setEvents(await request('/api/events/manage'));
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [request]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const showMessage = (text) => {
    setMessage(text);
    setError('');
    window.setTimeout(() => setMessage(''), 3000);
  };

  const createMainEvent = async (event) => {
    event.preventDefault();
    try {
      await request('/api/events', { method: 'POST', body: JSON.stringify({ event_name: mainEventName }) });
      setMainEventName('');
      await loadEvents();
      showMessage('Main event created successfully.');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const createSubEvent = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('sub_event_name', subEvent.name);
    formData.append('description', subEvent.description);
    formData.append('pdf', subEvent.file);

    try {
      await request(`/api/events/${subEvent.eventId}/subevents`, { method: 'POST', body: formData });
      setSubEvent({ eventId: '', name: '', description: '', file: null });
      event.target.reset();
      await loadEvents();
      showMessage('Subevent submitted for Admin or Super Admin verification.');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const verifySubEvent = async (subEventId) => {
    try {
      await request(`/api/events/subevents/${subEventId}/verify`, { method: 'PATCH' });
      await loadEvents();
      showMessage('Subevent verified and published.');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const saveEventName = async (eventId) => {
    try {
      await request(`/api/events/${eventId}`, { method: 'PATCH', body: JSON.stringify({ event_name: editingEventName }) });
      setEditingEventId(null);
      await loadEvents();
      showMessage('Main event updated.');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const saveSubEvent = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('sub_event_name', editingSub.name);
    formData.append('description', editingSub.description);
    if (editingSub.file) formData.append('pdf', editingSub.file);

    try {
      await request(`/api/events/subevents/${editingSub.id}`, { method: 'PATCH', body: formData });
      setEditingSub(null);
      await loadEvents();
      showMessage('Subevent updated.');
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
      <Box>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Box>
            <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: '0.14em' }}>CONTROL CENTRE</Typography>
            <Typography variant="h4" sx={{ fontWeight: 850, letterSpacing: '-0.02em' }}>Good to see you, {session.user.f_name}</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>Manage programme announcements, documents, and publication approvals from one place.</Typography>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}

        {canManageMainEvents && (
          <Paper component="form" onSubmit={createMainEvent} sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: '0 8px 24px rgba(16,42,67,0.06)' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>Create a main event</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Add a programme or advertisement category for Admin submissions.</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField fullWidth required label="Main event name" value={mainEventName} onChange={(event) => setMainEventName(event.target.value)} placeholder="B.Ed. Departmental 2026–28" />
              <Button type="submit" variant="contained" startIcon={<AddIcon />} sx={{ minWidth: 170 }}>Add event</Button>
            </Stack>
          </Paper>
        )}

        {canSubmitSubEvents && (
          <Paper component="form" onSubmit={createSubEvent} sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: '0 8px 24px rgba(16,42,67,0.06)' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>Submit a subevent</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Attach a clear description and PDF. An Admin or Super Admin will review it before publishing.</Typography>
            <Stack spacing={2}>
              <FormControl fullWidth required disabled={!events.length}>
                <InputLabel id="main-event-select-label">Main event</InputLabel>
                <Select
                  labelId="main-event-select-label"
                  label="Main event"
                  value={subEvent.eventId}
                  onOpen={loadEvents}
                  onChange={(event) => setSubEvent({ ...subEvent, eventId: event.target.value })}
                >
                  <MenuItem value=""><em>Select an event</em></MenuItem>
                  {events.map((item) => (
                    <MenuItem key={item.event_id} value={String(item.event_id)}>
                      {item.event_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {!events.length && (
                <Alert severity="info">
                  No main events are available. Ask an Admin or Super Admin to create one first.
                </Alert>
              )}
              <TextField required label="Subevent name" value={subEvent.name} onChange={(event) => setSubEvent({ ...subEvent, name: event.target.value })} />
              <TextField required multiline minRows={4} label="Description" value={subEvent.description} onChange={(event) => setSubEvent({ ...subEvent, description: event.target.value })} />
              <Button component="label" variant="outlined" startIcon={<PictureAsPdfOutlinedIcon />}>
                {subEvent.file ? subEvent.file.name : 'Choose PDF (max 10 MB)'}
                <input hidden required type="file" accept="application/pdf" onChange={(event) => setSubEvent({ ...subEvent, file: event.target.files[0] })} />
              </Button>
              <Button type="submit" variant="contained" disabled={!events.length || !subEvent.eventId}>
                Submit for verification
              </Button>
            </Stack>
          </Paper>
        )}

        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>{canReviewSubEvents ? 'All events and submissions' : 'Submitted subevents'}</Typography>
        <Stack spacing={2}>
          {events.map((item) => (
            <Card key={item.event_id} sx={{ borderRadius: 3 }}>
              <CardContent>
                {isSuperAdmin && editingEventId === item.event_id ? (
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 2 }}>
                    <TextField fullWidth size="small" value={editingEventName} onChange={(event) => setEditingEventName(event.target.value)} />
                    <Button startIcon={<SaveOutlinedIcon />} variant="contained" onClick={() => saveEventName(item.event_id)}>Save</Button>
                    <Button onClick={() => setEditingEventId(null)}>Cancel</Button>
                  </Stack>
                ) : (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'center', mb: 1.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800 }}>{item.event_name}</Typography>
                    {isSuperAdmin && <Button size="small" onClick={() => { setEditingEventId(item.event_id); setEditingEventName(item.event_name); }}>Edit event</Button>}
                  </Box>
                )}
                <Divider />
                <Stack spacing={1.5} sx={{ mt: 2 }}>
                  {(item.sub_events || []).map((subItem) => (
                    <Paper key={subItem.sub_event_id} variant="outlined" sx={{ p: 2 }}>
                      {canReviewSubEvents && editingSub?.id === subItem.sub_event_id ? (
                        <Box component="form" onSubmit={saveSubEvent}>
                          <Stack spacing={1.5}>
                            <TextField required label="Subevent name" value={editingSub.name} onChange={(event) => setEditingSub({ ...editingSub, name: event.target.value })} />
                            <TextField required multiline minRows={3} label="Description" value={editingSub.description} onChange={(event) => setEditingSub({ ...editingSub, description: event.target.value })} />
                            <Button component="label" variant="outlined" startIcon={<PictureAsPdfOutlinedIcon />}>
                              {editingSub.file ? editingSub.file.name : 'Replace PDF (optional)'}
                              <input hidden type="file" accept="application/pdf" onChange={(event) => setEditingSub({ ...editingSub, file: event.target.files[0] })} />
                            </Button>
                            <Stack direction="row" spacing={1}><Button type="submit" variant="contained">Save</Button><Button onClick={() => setEditingSub(null)}>Cancel</Button></Stack>
                          </Stack>
                        </Box>
                      ) : (
                        <>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'flex-start' }}>
                            <Box><Typography sx={{ fontWeight: 800 }}>{subItem.sub_event_name}</Typography><Typography color="text.secondary" sx={{ mt: 0.75, whiteSpace: 'pre-wrap' }}>{subItem.description}</Typography></Box>
                            <Chip size="small" label={subItem.status} color={subItem.status === 'verified' ? 'success' : 'warning'} />
                          </Box>
                          <Stack direction="row" spacing={1} sx={{ mt: 1.5, flexWrap: 'wrap' }}>
                            <Button size="small" href={`${API_BASE_URL}${subItem.pdf_url}`} target="_blank" startIcon={<PictureAsPdfOutlinedIcon />}>View PDF</Button>
                            {canReviewSubEvents && subItem.status !== 'verified' && <Button size="small" color="success" onClick={() => verifySubEvent(subItem.sub_event_id)} startIcon={<CheckIcon />}>Verify</Button>}
                            {canReviewSubEvents && <Button size="small" onClick={() => setEditingSub({ id: subItem.sub_event_id, name: subItem.sub_event_name, description: subItem.description, file: null })}>Edit</Button>}
                          </Stack>
                        </>
                      )}
                    </Paper>
                  ))}
                  {!item.sub_events?.length && <Typography color="text.secondary">No subevents submitted yet.</Typography>}
                </Stack>
              </CardContent>
            </Card>
          ))}
          {!events.length && <Alert severity="info">No main events are available yet.</Alert>}
        </Stack>
      </Container>
      </Box>
  );
}
