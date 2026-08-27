import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import { API_BASE_URL } from '../../../../config/api';
import { readSession } from '../../../../config/auth';

const emptyForm = {
  f_name: '',
  l_name: '',
  email: '',
  mobile: '',
  role_id: 2,
  password: '',
};

export default function UserManagementPage() {
  const navigate = useNavigate();
  const session = useMemo(readSession, []);
  const [users, setUsers] = useState([]);
  const [createForm, setCreateForm] = useState(emptyForm);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const request = useCallback(async (path, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
        ...(options.headers || {}),
      },
    });
    const payload = await response.json();
    if (!response.ok || !payload.success) throw new Error(payload.message || 'Request failed');
    return payload.data;
  }, [session.token]);

  const loadUsers = useCallback(async () => {
    try {
      setError('');
      setUsers(await request('/api/users'));
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [request]);

  useEffect(() => {
    if (Number(session.user?.role) !== 1) {
      navigate('/admin-home', { replace: true });
      return;
    }
    loadUsers();
  }, [loadUsers, navigate, session.user]);

  const showMessage = (text) => {
    setMessage(text);
    setError('');
    window.setTimeout(() => setMessage(''), 3000);
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await request('/api/users', { method: 'POST', body: JSON.stringify(createForm) });
      setCreateForm(emptyForm);
      await loadUsers();
      showMessage('User created successfully.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setEditForm({ f_name: user.f_name, l_name: user.l_name, email: user.email, mobile: user.mobile || '' });
    setError('');
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await request(`/api/users/${editingUser.user_id}`, { method: 'PATCH', body: JSON.stringify(editForm) });
      setEditingUser(null);
      await loadUsers();
      showMessage('User updated successfully.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  if (Number(session.user?.role) !== 1) return null;

  const filteredUsers = users.filter((user) => `${user.f_name} ${user.l_name} ${user.email} ${user.role_name}`.toLowerCase().includes(search.toLowerCase()));
  const adminCount = users.filter((user) => Number(user.role_id) === 2).length;
  const superAdminCount = users.filter((user) => Number(user.role_id) === 1).length;
  const webUserCount = users.filter((user) => Number(user.role_id) === 3).length;

  return (
    <Box>
      <Paper
        sx={{
          p: { xs: 2.5, md: 4 },
          borderRadius: 4,
          color: '#fff',
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(120deg, #102a43 0%, #174a73 58%, #1976a8 100%)',
          '&::after': { content: '""', position: 'absolute', width: 260, height: 260, borderRadius: '50%', right: -90, top: -130, bgcolor: 'rgba(255,255,255,0.08)' },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: { xs: 'flex-start', md: 'center' }, justifyContent: 'space-between', gap: 2 }}>
          <Box>
            <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: '0.16em', opacity: 0.72 }}>SUPER ADMIN WORKSPACE</Typography>
            <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 850, letterSpacing: '-0.025em' }}>User management</Typography>
            <Typography sx={{ mt: 0.75, maxWidth: 650, color: 'rgba(255,255,255,0.76)' }}>Manage authorised SCERT accounts and keep access details accurate from one secure workspace.</Typography>
          </Box>
          <Avatar sx={{ display: { xs: 'none', sm: 'flex' }, width: 64, height: 64, bgcolor: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.24)' }}>
            <GroupsOutlinedIcon sx={{ fontSize: 34 }} />
          </Avatar>
        </Box>
      </Paper>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2.5 }}>
        <Card sx={{ flex: 1, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2.25 }}>
            <Avatar sx={{ bgcolor: 'rgba(43,108,176,0.12)', color: 'primary.main' }}><GroupsOutlinedIcon /></Avatar>
            <Box><Typography variant="caption" color="text.secondary">Total users</Typography><Typography variant="h5" sx={{ fontWeight: 850 }}>{users.length}</Typography></Box>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2.25 }}>
            <Avatar sx={{ bgcolor: 'rgba(217,119,6,0.13)', color: 'secondary.main' }}><AdminPanelSettingsOutlinedIcon /></Avatar>
            <Box><Typography variant="caption" color="text.secondary">Admins</Typography><Typography variant="h5" sx={{ fontWeight: 850 }}>{adminCount}</Typography></Box>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2.25 }}>
            <Avatar sx={{ bgcolor: 'rgba(16,185,129,0.13)', color: 'success.main' }}><VerifiedUserOutlinedIcon /></Avatar>
            <Box><Typography variant="caption" color="text.secondary">Super Admins</Typography><Typography variant="h5" sx={{ fontWeight: 850 }}>{superAdminCount}</Typography></Box>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2.25 }}>
            <Avatar sx={{ bgcolor: 'rgba(124,58,237,0.12)', color: '#7c3aed' }}><PublicOutlinedIcon /></Avatar>
            <Box><Typography variant="caption" color="text.secondary">Web Users</Typography><Typography variant="h5" sx={{ fontWeight: 850 }}>{webUserCount}</Typography></Box>
          </CardContent>
        </Card>
      </Stack>

      {error && <Alert severity="error" sx={{ mt: 3 }}>{error}</Alert>}
      {message && <Alert severity="success" sx={{ mt: 3 }}>{message}</Alert>}

      <Paper component="form" onSubmit={handleCreate} sx={{ mt: 3, p: { xs: 2, md: 3 }, borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: '0 10px 28px rgba(16,42,67,0.06)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}><PersonAddAlt1OutlinedIcon /></Avatar>
          <Box><Typography variant="h6" sx={{ fontWeight: 800 }}>Add user</Typography><Typography variant="body2" color="text.secondary">Create a new authorised account.</Typography></Box>
        </Box>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField fullWidth required label="First name" value={createForm.f_name} onChange={(event) => setCreateForm({ ...createForm, f_name: event.target.value })} />
            <TextField fullWidth required label="Last name" value={createForm.l_name} onChange={(event) => setCreateForm({ ...createForm, l_name: event.target.value })} />
          </Stack>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField fullWidth required type="email" label="Email" value={createForm.email} onChange={(event) => setCreateForm({ ...createForm, email: event.target.value })} />
            <TextField fullWidth label="Mobile" value={createForm.mobile} onChange={(event) => setCreateForm({ ...createForm, mobile: event.target.value })} />
          </Stack>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <FormControl fullWidth required>
              <InputLabel id="new-user-role-label">Role</InputLabel>
              <Select labelId="new-user-role-label" label="Role" value={createForm.role_id} onChange={(event) => setCreateForm({ ...createForm, role_id: event.target.value })}>
                <MenuItem value={2}>Admin</MenuItem>
                <MenuItem value={1}>Super Admin</MenuItem>
                <MenuItem value={3}>Web User</MenuItem>
              </Select>
            </FormControl>
            <TextField fullWidth required type="password" label="Initial password" value={createForm.password} onChange={(event) => setCreateForm({ ...createForm, password: event.target.value })} helperText="Minimum 5 characters" />
          </Stack>
          <Button type="submit" variant="contained" disabled={saving} sx={{ alignSelf: 'flex-start' }}>Add user</Button>
        </Stack>
      </Paper>

      <Box sx={{ mt: 4, mb: 1.5, display: 'flex', alignItems: { xs: 'flex-start', md: 'center' }, justifyContent: 'space-between', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
        <Box><Typography variant="h6" sx={{ fontWeight: 800 }}>Existing users</Typography><Typography variant="body2" color="text.secondary">Review and update account details.</Typography></Box>
        <TextField
          size="small"
          placeholder="Search users"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchOutlinedIcon sx={{ color: 'text.disabled' }} /></InputAdornment> } }}
          sx={{ width: { xs: '100%', md: 280 } }}
        />
      </Box>
      <TableContainer component={Paper} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', boxShadow: '0 10px 28px rgba(16,42,67,0.05)' }}>
        <Table>
          <TableHead sx={{ bgcolor: 'rgba(43,108,176,0.05)' }}>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Role</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.user_id} hover>
                <TableCell>
                  <Stack direction="row" alignItems="center" spacing={1.25}>
                    <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: '0.75rem', fontWeight: 800 }}>{`${user.f_name?.[0] || ''}${user.l_name?.[0] || ''}`.toUpperCase()}</Avatar>
                    <Typography sx={{ fontWeight: 700 }}>{user.f_name} {user.l_name}</Typography>
                  </Stack>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.mobile || '—'}</TableCell>
                <TableCell><Chip size="small" label={user.role_name || `Role ${user.role_id}`} /></TableCell>
                <TableCell align="right"><Button size="small" startIcon={<EditOutlinedIcon />} onClick={() => openEdit(user)}>Edit</Button></TableCell>
              </TableRow>
            ))}
            {!filteredUsers.length && <TableRow><TableCell colSpan={5}><Typography color="text.secondary">No matching users found.</Typography></TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={Boolean(editingUser)} onClose={() => !saving && setEditingUser(null)} fullWidth maxWidth="sm">
        <Box component="form" onSubmit={handleUpdate}>
          <DialogTitle>Edit user</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ pt: 1 }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField fullWidth required label="First name" value={editForm.f_name || ''} onChange={(event) => setEditForm({ ...editForm, f_name: event.target.value })} />
                <TextField fullWidth required label="Last name" value={editForm.l_name || ''} onChange={(event) => setEditForm({ ...editForm, l_name: event.target.value })} />
              </Stack>
              <TextField fullWidth required type="email" label="Email" value={editForm.email || ''} onChange={(event) => setEditForm({ ...editForm, email: event.target.value })} />
              <TextField fullWidth label="Mobile" value={editForm.mobile || ''} onChange={(event) => setEditForm({ ...editForm, mobile: event.target.value })} />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setEditingUser(null)} disabled={saving}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={saving}>Save changes</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
