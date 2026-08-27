import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/**
 * Reusable page header bar — matches the dark maroon banner
 * shown on inner pages of the SCERT reference design.
 */
export default function PageHeader({ title }) {
  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #0f2b48 0%, #1a365d 50%, #2b6cb0 100%)',
        py: 1.2,
        px: 3,
        textAlign: 'center',
        borderBottom: '3px solid #d97706',
      }}
    >
      <Typography
        variant="h6"
        sx={{
          color: '#ffffff',
          fontWeight: 700,
          fontSize: { xs: '0.95rem', md: '1.1rem' },
          letterSpacing: '0.03em',
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}
