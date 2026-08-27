import React, { useState, useEffect, useCallback } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

const slides = [
  {
    gradient: 'linear-gradient(135deg, #0f2b48 0%, #1a365d 40%, #2b6cb0 100%)',
    titleEn: 'Transforming Education in Chhattisgarh',
    titleHi: 'छत्तीसगढ़ में शिक्षा का परिवर्तन',
    subtitleEn: 'Building the future through quality teacher training and innovative curriculum development',
    subtitleHi: 'गुणवत्तापूर्ण शिक्षक प्रशिक्षण और नवीन पाठ्यक्रम विकास के माध्यम से भविष्य का निर्माण',
    bullets: null,
  },
  {
    gradient: 'linear-gradient(135deg, #0b1a30 0%, #1e3a8a 40%, #3182ce 100%)',
    titleEn: 'NEP 2020 Implementation',
    titleHi: 'NEP 2020 कार्यान्वयन',
    subtitleEn: 'Key Initiatives Under Progress:',
    subtitleHi: 'प्रमुख पहल प्रगति पर:',
    bulletsEn: [
      'Competency-Based Curriculum Framework',
      'Foundational Literacy & Numeracy Mission',
      'Integrated Teacher Training Programs',
      'Multilingual Education Support',
    ],
    bulletsHi: [
      'दक्षता आधारित पाठ्यक्रम ढांचा',
      'बुनियादी साक्षरता एवं संख्यात्मकता मिशन',
      'एकीकृत शिक्षक प्रशिक्षण कार्यक्रम',
      'बहुभाषी शिक्षा सहायता',
    ],
  },
  {
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #5a67d8 100%)',
    titleEn: 'NISHTHA Training Program',
    titleHi: 'निष्ठा प्रशिक्षण कार्यक्रम',
    subtitleEn: 'Empowering 1.5 Lakh teachers across Chhattisgarh with modern pedagogical skills',
    subtitleHi: '1.5 लाख शिक्षकों को आधुनिक शैक्षणिक कौशल से सशक्त बनाना',
    bulletsEn: [
      'Online & Blended Learning Modules',
      'Subject-Specific Pedagogical Training',
      'ICT Integration in Classrooms',
    ],
    bulletsHi: [
      'ऑनलाइन और मिश्रित शिक्षण मॉड्यूल',
      'विषय-विशिष्ट शैक्षणिक प्रशिक्षण',
      'कक्षाओं में ICT एकीकरण',
    ],
  },
];

export default function HeroSlider({ language }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const isHi = language === 'hi';

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const slide = slides[current];

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: { xs: 220, md: 300 },
        background: slide.gradient,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        transition: 'background 0.6s ease',
      }}
    >
      {/* Decorative circles */}
      <Box
        sx={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 300,
          height: 300,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.05)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -80,
          left: '40%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.03)',
        }}
      />

      {/* Content */}
      <Box
        sx={{
          maxWidth: 900,
          mx: 'auto',
          px: { xs: 4, md: 8 },
          py: { xs: 3, md: 4 },
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            color: '#ffffff',
            fontWeight: 700,
            mb: 1.2,
            fontSize: { xs: '1.35rem', md: '1.9rem' },
            textShadow: '0 2px 8px rgba(0,0,0,0.2)',
          }}
        >
          {isHi ? slide.titleHi : slide.titleEn}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: 'rgba(255,255,255,0.9)',
            fontWeight: 400,
            mb: slide.bulletsEn ? 1.2 : 0,
            fontSize: { xs: '0.85rem', md: '1.05rem' },
          }}
        >
          {isHi ? slide.subtitleHi : slide.subtitleEn}
        </Typography>
        {slide.bulletsEn && (
          <Box
            sx={{
              bgcolor: 'rgba(255,255,255,0.12)',
              borderRadius: 2,
              px: 2.5,
              py: 1.5,
              backdropFilter: 'blur(4px)',
              mt: 1,
            }}
          >
            {(isHi ? slide.bulletsHi : slide.bulletsEn)?.map?.((b, i) => (
              <Typography
                key={i}
                sx={{
                  color: '#fff',
                  fontSize: { xs: '0.8rem', md: '0.92rem' },
                  py: 0.2,
                  '&::before': { content: '"•  "' },
                }}
              >
                {b}
              </Typography>
            ))}
          </Box>
        )}
      </Box>

      {/* Navigation Arrows */}
      <IconButton
        onClick={prev}
        sx={{
          position: 'absolute',
          left: { xs: 4, md: 16 },
          top: '50%',
          transform: 'translateY(-50%)',
          color: '#fff',
          bgcolor: 'rgba(255,255,255,0.15)',
          '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
        }}
      >
        <ChevronLeftIcon sx={{ fontSize: 32 }} />
      </IconButton>
      <IconButton
        onClick={next}
        sx={{
          position: 'absolute',
          right: { xs: 4, md: 16 },
          top: '50%',
          transform: 'translateY(-50%)',
          color: '#fff',
          bgcolor: 'rgba(255,255,255,0.15)',
          '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
        }}
      >
        <ChevronRightIcon sx={{ fontSize: 32 }} />
      </IconButton>

      {/* Dots + Pause */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        {slides?.map?.((_, i) => (
          <Box
            key={i}
            onClick={() => setCurrent(i)}
            sx={{
              width: current === i ? 28 : 10,
              height: 10,
              borderRadius: 5,
              bgcolor: current === i ? '#fff' : 'rgba(255,255,255,0.45)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
        <IconButton
          size="small"
          onClick={() => setPaused((p) => !p)}
          sx={{ color: '#fff', ml: 1 }}
        >
          {paused ? <PlayArrowIcon sx={{ fontSize: 18 }} /> : <PauseIcon sx={{ fontSize: 18 }} />}
        </IconButton>
      </Box>
    </Box>
  );
}
