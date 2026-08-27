import React from 'react';
import { Link as RouterLink, useOutletContext } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';

// Protected Admin landing page.

export default function AdminHomePage() {
  const { user } = useOutletContext();

  return (
    <Box>
      <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: '0.14em' }}>ADMIN WORKSPACE</Typography>
      <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 850, letterSpacing: '-0.02em' }}>Welcome, {user?.f_name}</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.75, maxWidth: 680 }}>Submit event advertisements and supporting documents for Super Admin verification.</Typography>

      <Card sx={{ mt: 3, maxWidth: 680, borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <UploadFileOutlinedIcon color="primary" sx={{ fontSize: 36 }} />
          <Typography variant="h6" sx={{ mt: 1.5, fontWeight: 800 }}>Submit an advertisement</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.75 }}>Choose a main event, add the subevent details, and attach a PDF for review.</Typography>
          <Button component={RouterLink} to="/admin-home-event-management" variant="contained" sx={{ mt: 2 }}>Open event management</Button>
        </CardContent>
      </Card>
      <Alert severity="info" sx={{ mt: 3, maxWidth: 680 }}>Submitted items remain pending until a Super Admin verifies them.</Alert>
    </Box>
  );
}
