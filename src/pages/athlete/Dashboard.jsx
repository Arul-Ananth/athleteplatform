import React from 'react';
import { Box, Button, Chip, Grid, Stack, Typography } from '@mui/material';
import ScoreRing from '../../components/ScoreRing';
import SectionCard from '../../components/SectionCard';
import MetricsPanel from '../../components/MetricsPanel';
import EmptyState from '../../components/EmptyState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import { useAppContext } from '../../context/AppContext';
import { mockGoalWeek, mockVideos } from '../../mock/data';
import usePageState from '../../hooks/usePageState';

export default function AthleteDashboard() {
  const { currentUser } = useAppContext();
  const { isLoading, isEmpty, isError, onRetry } = usePageState();
  const latestVideo = mockVideos.find((video) => video.userId === currentUser?.id) || mockVideos[0];
  const todaysGoal = mockGoalWeek[0];

  if (isLoading) return <LoadingSkeletons lines={5} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="No activity yet"
        description="Upload your first performance video to unlock your AI score."
        actionLabel="Upload video"
      />
    );
  }

  return (
    <Stack spacing={3}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <SectionCard>
            <Stack spacing={2} alignItems="center">
              <Typography variant="subtitle1" color="text.secondary">
                Talent Score
              </Typography>
              <ScoreRing value={latestVideo?.aiScore || 0} />
              <Typography variant="body2" color="text.secondary">
                Confidence {Math.round((latestVideo?.confidence || 0.82) * 100)}%
              </Typography>
            </Stack>
          </SectionCard>
        </Grid>
        <Grid item xs={12} md={8}>
          <SectionCard>
            <Stack spacing={2}>
              <Typography variant="h6">Today AI Goals</Typography>
              {todaysGoal.isRestDay ? (
                <Box>
                  <Typography variant="h5">Recovery Day</Typography>
                  <Typography color="text.secondary">Focus on sleep and hydration.</Typography>
                </Box>
              ) : (
                <Stack spacing={1}>
                  {todaysGoal.tasks.map((task) => (
                    <Chip key={task.id} label={task.task} variant="outlined" />
                  ))}
                </Stack>
              )}
              <Button variant="outlined">Open daily goals</Button>
            </Stack>
          </SectionCard>
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <SectionCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Visibility Boost Meter
            </Typography>
            <Stack spacing={2}>
              <Chip label="Verify athlete ID" color="warning" variant="outlined" />
              <Chip label="Upload certificate" variant="outlined" />
              <Chip label="Complete goals" variant="outlined" />
              <Typography variant="body2" color="text.secondary">
                Verification increases leaderboard visibility by 2x.
              </Typography>
            </Stack>
          </SectionCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <SectionCard>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Recent Metrics
            </Typography>
            <MetricsPanel metrics={latestVideo?.metrics || []} />
          </SectionCard>
        </Grid>
      </Grid>
    </Stack>
  );
}
