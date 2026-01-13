import React from 'react';
import {
  Avatar,
  Box,
  Chip,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography
} from '@mui/material';
import ScoreRing from '../../components/ScoreRing';
import MetricsPanel from '../../components/MetricsPanel';
import SectionCard from '../../components/SectionCard';
import VideoBreakdownDrawer from '../../components/VideoBreakdownDrawer';
import VerificationBadge from '../../components/VerificationBadge';
import { useAppContext } from '../../context/AppContext';
import { mockVideos } from '../../mock/data';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

const tabs = ['Overview', 'Videos', 'Certificates', 'Stats'];

export default function AthleteProfile() {
  const { currentUser } = useAppContext();
  const { isLoading, isEmpty, isError, onRetry } = usePageState();
  const [tab, setTab] = React.useState(0);
  const [breakdownOpen, setBreakdownOpen] = React.useState(false);
  const [selectedVideo, setSelectedVideo] = React.useState(null);
  const videos = mockVideos.filter((video) => video.userId === currentUser?.id);

  if (isLoading) return <LoadingSkeletons lines={6} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="Profile is empty"
        description="Upload a performance video to populate your profile insights."
        actionLabel="Upload video"
      />
    );
  }

  return (
    <Stack spacing={3}>
      <SectionCard>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="center">
          <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main' }}>
            {currentUser?.name?.[0]}
          </Avatar>
          <Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography variant="h5">{currentUser?.name}</Typography>
              <VerificationBadge status={currentUser?.verificationStatus} />
            </Stack>
            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 1 }}>
              {currentUser?.sportsInterests?.map((sport) => (
                <Chip key={sport} label={sport} variant="outlined" />
              ))}
              <Chip label={currentUser?.location} variant="outlined" />
            </Stack>
          </Box>
        </Stack>
      </SectionCard>
      <Tabs value={tab} onChange={(event, value) => setTab(value)}>
        {tabs.map((label) => (
          <Tab key={label} label={label} />
        ))}
      </Tabs>
      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <SectionCard>
              <ScoreRing value={videos[0]?.aiScore || 0} />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                AI score combines technique, power, and consistency signals.
              </Typography>
            </SectionCard>
          </Grid>
          <Grid item xs={12} md={8}>
            <SectionCard>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Key Metrics
              </Typography>
              <MetricsPanel metrics={videos[0]?.metrics || []} />
            </SectionCard>
          </Grid>
        </Grid>
      )}
      {tab === 1 && (
        <Grid container spacing={3}>
          {videos.map((video) => (
            <Grid item xs={12} md={6} key={video.id}>
              <SectionCard>
                <Stack spacing={2}>
                  <Box
                    sx={{
                      borderRadius: 2,
                      overflow: 'hidden',
                      border: '1px solid rgba(148,163,184,0.2)'
                    }}
                  >
                    <video src={video.url} style={{ width: '100%' }} controls />
                  </Box>
                  <Typography variant="subtitle1">{video.title}</Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip label={`${video.aiScore} score`} color="primary" />
                    <Chip label={`Confidence ${Math.round(video.confidence * 100)}%`} variant="outlined" />
                  </Stack>
                  <Chip
                    label="View AI Breakdown"
                    onClick={() => {
                      setSelectedVideo(video);
                      setBreakdownOpen(true);
                    }}
                    variant="outlined"
                  />
                </Stack>
              </SectionCard>
            </Grid>
          ))}
        </Grid>
      )}
      {tab === 2 && (
        <SectionCard>
          <Stack spacing={2}>
            <Typography variant="h6">Certificates</Typography>
            <Stack direction="row" spacing={2}>
              <Chip label="National meet certificate" color="warning" />
              <Chip label="School ID" color="success" />
            </Stack>
          </Stack>
        </SectionCard>
      )}
      {tab === 3 && (
        <SectionCard>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Performance Trend
          </Typography>
          <Stack spacing={2}>
            {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((label, index) => (
              <Box key={label}>
                <Typography variant="caption" color="text.secondary">
                  {label}
                </Typography>
                <Box
                  sx={{
                    height: 10,
                    borderRadius: 999,
                    background: 'rgba(148,163,184,0.2)',
                    overflow: 'hidden'
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: `${65 + index * 7}%`,
                      background: 'linear-gradient(90deg, #38bdf8, #f59e0b)'
                    }}
                  />
                </Box>
              </Box>
            ))}
          </Stack>
        </SectionCard>
      )}
      <VideoBreakdownDrawer
        open={breakdownOpen}
        onClose={() => setBreakdownOpen(false)}
        video={selectedVideo}
      />
    </Stack>
  );
}
