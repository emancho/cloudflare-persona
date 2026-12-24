//== React imports
import React, { memo, useCallback, useMemo } from 'react';
//== Material UI
import { Box, Slider, Stack, Typography } from '@mui/material';

/*
Component Description:
    ProgressBar :- This component displays progress bar used in the radio show RadioDisplayComponent
*/

// Memoize formatTime function since it doesn't depend on component state
const formatTime = (time) => {
  if (time && !isNaN(time)) {
    const minutes = Math.floor(time / 60);
    const formatMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const seconds = Math.floor(time % 60);
    const formatSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${formatMinutes}:${formatSeconds}`;
  }
  return '00:00';
};

const timeStyles = {
  minWidth: 44,
  fontVariantNumeric: 'tabular-nums',
  color: 'text.secondary',
  userSelect: 'none',
};

const ProgressBar = memo(({
  audioRef,
  timeProgress,
  duration,
  setTimeProgress,
}) => {
  const safeDuration = duration && !isNaN(duration) ? duration : 0;

  const handleProgressChange = useCallback((_, value) => {
    if (audioRef?.current) {
      audioRef.current.currentTime = value;
    }
    setTimeProgress(value);
  }, [audioRef, setTimeProgress]);

  // Keep the slider value within its available range
  const currentValue = Math.min(Math.max(timeProgress || 0, 0), safeDuration);

  // Memoize formatted times to prevent recalculation on re-renders
  const formattedTimeProgress = useMemo(() => formatTime(currentValue), [currentValue]);
  const formattedDuration = useMemo(() => formatTime(safeDuration), [safeDuration]);

  return (
    <Box sx={{ width: '100%', px: { xs: 1, sm: 2 } }}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Typography variant="body2" sx={{ ...timeStyles, textAlign: 'right' }}>
          {formattedTimeProgress}
        </Typography>

        <Slider
          value={currentValue}
          min={0}
          max={safeDuration || 1}
          onChange={handleProgressChange}
          disabled={!safeDuration}
          aria-label="Audio progress"
          getAriaValueText={formatTime}
          valueLabelDisplay="auto"
          valueLabelFormat={formatTime}
          sx={{
            color: '#0a3e0a',
            height: 6,
            py: 1.5,
            '& .MuiSlider-rail': {
              opacity: 0.25,
            },
            '& .MuiSlider-track': {
              border: 0,
            },
            '& .MuiSlider-thumb': {
              width: 14,
              height: 14,
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.25)',
              '&:hover, &.Mui-focusVisible': {
                boxShadow: '0 0 0 6px rgba(10, 62, 10, 0.15)',
              },
            },
            '& .MuiSlider-valueLabel': {
              backgroundColor: '#0a3e0a',
            },
          }}
        />

        <Typography variant="body2" sx={timeStyles}>
          {formattedDuration}
        </Typography>
      </Stack>
    </Box>
  );
});

export default ProgressBar;