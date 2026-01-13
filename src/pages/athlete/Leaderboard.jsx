import React from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Drawer,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Slider,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ScoreRing from '../../components/ScoreRing';
import SectionCard from '../../components/SectionCard';
import { useAppContext } from '../../context/AppContext';
import { mockVideos } from '../../mock/data';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

export default function AthleteLeaderboard() {
  const { currentUser, sportsCatalog } = useAppContext();
  const { isLoading, isEmpty, isError, onRetry } = usePageState();
  const [sport, setSport] = React.useState(currentUser?.sportsInterests?.[0] || sportsCatalog[0]);
  const [verifiedOnly, setVerifiedOnly] = React.useState(true);
  const [scoreRange, setScoreRange] = React.useState([60, 98]);
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewEntry, setPreviewEntry] = React.useState(null);

  if (isLoading) return <LoadingSkeletons lines={6} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="No leaderboard yet"
        description="Upload a video to appear in sport leaderboards."
        actionLabel="Upload video"
      />
    );
  }

  const entries = mockVideos
    .filter((video) => video.sport === sport)
    .map((video, index) => ({
      rank: index + 1,
      name: video.title,
      score: video.aiScore,
      isVerified: true,
      location: 'Chennai, IN'
    }));

  const openPreview = (entry) => {
    setPreviewEntry(entry);
    setPreviewOpen(true);
  };

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6">Sport Leaderboard</Typography>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
              <Select value={sport} onChange={(event) => setSport(event.target.value)}>
                {sportsCatalog.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
              <TextField label="Location" size="small" />
              <Box sx={{ minWidth: 180 }}>
                <Typography variant="caption" color="text.secondary">
                  Score range
                </Typography>
                <Slider value={scoreRange} onChange={(event, value) => setScoreRange(value)} valueLabelDisplay="auto" />
              </Box>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="body2">Verified only</Typography>
                <Switch checked={verifiedOnly} onChange={(event) => setVerifiedOnly(event.target.checked)} />
              </Stack>
            </Stack>
            <Chip label="AI-generated leaderboard" color="info" variant="outlined" />
          </Stack>
        </CardContent>
      </Card>
      <Grid container spacing={3}>
        {entries.slice(0, 3).map((entry) => (
          <Grid item xs={12} md={4} key={entry.rank}>
            <SectionCard>
              <Stack spacing={2} alignItems="center">
                <Typography variant="h6">#{entry.rank}</Typography>
                <ScoreRing value={entry.score} size={90} />
                <Typography variant="subtitle2">{entry.name}</Typography>
                <Button size="small" variant="outlined" onClick={() => openPreview(entry)}>
                  Preview
                </Button>
              </Stack>
            </SectionCard>
          </Grid>
        ))}
      </Grid>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            {entries.map((entry) => (
              <Box
                key={entry.rank}
                onClick={() => openPreview(entry)}
                sx={{ cursor: 'pointer' }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography>
                    #{entry.rank} {entry.name}
                  </Typography>
                  <Chip label={`${entry.score}`} color="primary" />
                </Stack>
                <Divider sx={{ my: 1, opacity: 0.2 }} />
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>
      <Drawer
        anchor="right"
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        sx={{ '& .MuiDrawer-paper': { width: 360, p: 3 } }}
      >
        <Stack spacing={2}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Athlete Preview</Typography>
            <IconButton onClick={() => setPreviewOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'primary.main' }}>{previewEntry?.name?.[0]}</Avatar>
            <Box>
              <Typography variant="subtitle1">{previewEntry?.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                {previewEntry?.location}
              </Typography>
            </Box>
          </Stack>
          <ScoreRing value={previewEntry?.score || 0} size={100} />
          <Stack direction="row" spacing={1}>
            <Chip label={sport} variant="outlined" />
            <Chip label={previewEntry?.isVerified ? 'Verified' : 'Unverified'} color="success" />
          </Stack>
          <Button variant="contained">View full profile</Button>
        </Stack>
      </Drawer>
    </Stack>
  );
}
