import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import PageHeader from '../../../components/PageHeader/PageHeader';
import Deadlines from '../../../components/Deadlines/Deadlines';

export default function DeadlinesPage() {
  const { language } = useOutletContext();
  const isHi = language === 'hi';

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '60vh' }}>
      <PageHeader title={isHi ? 'महत्वपूर्ण समय सीमा' : 'Important Deadlines'} />
      <Deadlines language={language} />
    </Box>
  );
}
