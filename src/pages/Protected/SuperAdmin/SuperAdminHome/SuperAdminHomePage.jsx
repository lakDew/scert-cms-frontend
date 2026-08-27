import React from 'react';
import { Link as RouterLink, useOutletContext } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import AddBusinessOutlinedIcon from '@mui/icons-material/AddBusinessOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';

// Protected Super Admin landing page.

export default function SuperAdminHomePage() {
  const { user } = useOutletContext();

  return (
    <Box>
      <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: '0.14em' }}>SUPER ADMIN WORKSPACE</Typography>
      <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 850, letterSpacing: '-0.02em' }}>Welcome, {user?.f_name}</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.75, maxWidth: 680 }}>Create programme categories, review submissions, and publish verified information to the SCERT website.</Typography>

      <Grid container spacing={2.5} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <AddBusinessOutlinedIcon color="primary" sx={{ fontSize: 34 }} />
              <Typography variant="h6" sx={{ mt: 1.5, fontWeight: 800 }}>Manage events</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75 }}>Create and edit the main event categories used by Admin submissions.</Typography>
              <Button component={RouterLink} to="/superadmin-home-event-management" variant="contained" sx={{ mt: 2 }}>Open event management</Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <FactCheckOutlinedIcon color="secondary" sx={{ fontSize: 34 }} />
              <Typography variant="h6" sx={{ mt: 1.5, fontWeight: 800 }}>Review submissions</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75 }}>Verify submitted advertisements and make approved information public.</Typography>
              <Button component={RouterLink} to="/superadmin-home-event-management" variant="outlined" sx={{ mt: 2 }}>Review pending items</Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Alert severity="info" sx={{ mt: 3 }}>Use the drawer to move between your Super Admin tools.</Alert>
    </Box>
  );
}
