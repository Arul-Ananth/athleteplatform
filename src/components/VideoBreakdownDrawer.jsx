import React from 'react';
import {
  Box,
  Chip,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import MetricsPanel from './MetricsPanel';

const timestamps = ['00:05', '00:21', '00:46', '01:10'];

export default function VideoBreakdownDrawer({ open, onClose, video }) {
  const videoRef = React.useRef(null);

  if (!video) return null;

  const jumpToTimestamp = (time) => {
    if (!videoRef.current) return;
    const [min, sec] = time.split(':').map((value) => Number(value));
    videoRef.current.currentTime = min * 60 + sec;
    videoRef.current.play();
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDrawer-paper': { width: 420, p: 3 } }}
    >
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">AI Video Breakdown</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <Box sx={{ borderRadius: 2, overflow: 'hidden', border: '1px solid rgba(148,163,184,0.2)' }}>
          <video ref={videoRef} src={video.url} controls style={{ width: '100%' }} />
        </Box>
        <Typography variant="subtitle1">Metrics</Typography>
        <MetricsPanel metrics={video.metrics} />
        <Typography variant="subtitle1">Key moments</Typography>
        <List sx={{ background: 'rgba(15,23,42,0.6)', borderRadius: 2 }}>
          {timestamps.map((time) => (
            <ListItemButton key={time} onClick={() => jumpToTimestamp(time)}>
              <ListItemText primary={`Timestamp ${time}`} secondary="Acceleration phase" />
            </ListItemButton>
          ))}
        </List>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {['Starts', 'Stride length', 'Breathing', 'Turnovers'].map((chip) => (
            <Chip key={chip} label={chip} variant="outlined" />
          ))}
        </Stack>
      </Stack>
    </Drawer>
  );
}
