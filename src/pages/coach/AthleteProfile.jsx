import React from 'react';
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import ScoreRing from '../../components/ScoreRing';
import MetricsPanel from '../../components/MetricsPanel';
import VideoBreakdownDrawer from '../../components/VideoBreakdownDrawer';
import { mockVideos } from '../../mock/data';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

export default function CoachAthleteProfile() {
  const [breakdownOpen, setBreakdownOpen] = React.useState(false);
  const video = mockVideos[0];
  const { isLoading, isError, isEmpty, onRetry } = usePageState();

  if (isLoading) return <LoadingSkeletons lines={4} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="No athlete selected"
        description="Select an athlete to view the scout profile."
      />
    );
  }

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h5">Athlete Scout View</Typography>
            <Stack direction="row" spacing={1}>
              <Chip label="Verified" color="success" />
              <Chip label="Track Sprint" variant="outlined" />
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <ScoreRing value={video.aiScore} />
            <MetricsPanel metrics={video.metrics} />
            <Stack direction="row" spacing={2}>
              <Button variant="outlined">Shortlist</Button>
              <Button variant="contained">Add note</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6">Videos</Typography>
            <Box sx={{ borderRadius: 2, overflow: 'hidden', border: '1px solid rgba(148,163,184,0.2)' }}>
              <video src={video.url} controls style={{ width: '100%' }} />
            </Box>
            <Button variant="outlined" onClick={() => setBreakdownOpen(true)}>
              View AI Breakdown
            </Button>
          </Stack>
        </CardContent>
      </Card>
      <VideoBreakdownDrawer open={breakdownOpen} onClose={() => setBreakdownOpen(false)} video={video} />
    </Stack>
  );
}
