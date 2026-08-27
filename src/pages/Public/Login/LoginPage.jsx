import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { API_BASE_URL } from '../../../config/api';

const roleLandingRoutes = {
  1: '/superadmin-home',
  2: '/admin-home',
  3: '/web-user-home',
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || 'Login failed');
      }

      sessionStorage.setItem('authToken', payload.data.token);
      sessionStorage.setItem('authUser', JSON.stringify(payload.data.user));
      navigate(roleLandingRoutes[payload.data.user.role] || '/login', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'Unable to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: { xs: 2, md: 4 }, bgcolor: '#eef3f8' }}>
      <Container maxWidth="lg" disableGutters>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' }, minHeight: { md: 650 }, overflow: 'hidden', borderRadius: 4, boxShadow: '0 24px 70px rgba(16,42,67,0.18)' }}>
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: { md: 6, lg: 8 }, color: '#fff',
              background: 'linear-gradient(145deg, #102a43 0%, #174a73 55%, #1976a8 100%)', position: 'relative', overflow: 'hidden',
              '&::before': { content: '""', position: 'absolute', width: 360, height: 360, borderRadius: '50%', right: -150, top: -120, bgcolor: 'rgba(255,255,255,0.08)' },
              '&::after': { content: '""', position: 'absolute', width: 260, height: 260, borderRadius: '50%', left: -140, bottom: -120, border: '1px solid rgba(255,255,255,0.14)' },
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Avatar sx={{ width: 52, height: 52, bgcolor: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.32)', fontSize: '0.75rem', fontWeight: 800 }}>SCERT</Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 800, lineHeight: 1.2 }}>SCERT Chhattisgarh</Typography>
                  <Typography sx={{ fontSize: '0.76rem', opacity: 0.72 }}>Content management portal</Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 470 }}>
              <Typography variant="h3" sx={{ fontWeight: 850, lineHeight: 1.08, letterSpacing: '-0.035em' }}>Publish information that matters.</Typography>
              <Typography sx={{ mt: 2, fontSize: '1.02rem', lineHeight: 1.8, opacity: 0.78 }}>Manage programme advertisements, supporting documents, and public updates from one secure workspace.</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 4, color: 'rgba(255,255,255,0.78)' }}>
                <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2">Role-based event publishing</Typography>
              </Box>
            </Box>
            <Typography sx={{ position: 'relative', zIndex: 1, fontSize: '0.75rem', opacity: 0.58 }}>State Council of Educational Research and Training</Typography>
          </Box>

          <Paper square elevation={0} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', p: { xs: 3, sm: 5, md: 6 }, bgcolor: '#fff' }}>
            <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => navigate('/')} sx={{ alignSelf: 'flex-start', mb: { xs: 4, md: 7 }, color: 'text.secondary' }}>
              Back to website
            </Button>
            <Box sx={{ maxWidth: 430, width: '100%', mx: 'auto' }}>
              <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1.25, mb: 4 }}>
                <Avatar sx={{ bgcolor: 'primary.dark', fontSize: '0.68rem', fontWeight: 800 }}>SCERT</Avatar>
                <Typography sx={{ fontWeight: 800, color: 'primary.dark' }}>SCERT CMS</Typography>
              </Box>
              <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.14em' }}>WELCOME BACK</Typography>
              <Typography variant="h4" sx={{ mt: 0.6, fontWeight: 850, letterSpacing: '-0.025em', color: '#102a43' }}>Sign in to continue</Typography>
              <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>Access event publishing and verification tools using your authorised account.</Typography>

              {error && <Alert severity="error" sx={{ mt: 3 }}>{error}</Alert>}

              <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3.5 }}>
                <TextField
                  fullWidth required label="Email address" type="email" value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><EmailOutlinedIcon sx={{ color: 'text.disabled' }} /></InputAdornment> } }}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth required label="Password" type="password" value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  slotProps={{ input: { startAdornment: <InputAdornment position="start"><LockOutlinedIcon sx={{ color: 'text.disabled' }} /></InputAdornment> }} }
                  sx={{ mb: 3 }}
                />
                <Button fullWidth type="submit" variant="contained" size="large" disabled={loading} endIcon={!loading && <ArrowForwardRoundedIcon />} sx={{ py: 1.35, fontWeight: 800, borderRadius: 2 }}>
                  {loading ? 'Signing in…' : 'Sign in securely'}
                </Button>
              </Box>

              <Divider sx={{ my: 3 }} />
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', lineHeight: 1.6 }}>
                This portal is restricted to authorised SCERT administrators.
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
