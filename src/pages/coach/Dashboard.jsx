import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Slider,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import ScoreRing from '../../components/ScoreRing';
import SectionCard from '../../components/SectionCard';
import { useAppContext } from '../../context/AppContext';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';

export default function CoachDashboard() {
  const { users, currentUser } = useAppContext();
  const { isLoading, isError, onRetry } = usePageState();
  const athletes = users.filter((user) => user.role === 'athlete');

  if (isLoading) return <LoadingSkeletons lines={6} />;
  if (isError) return <ErrorState onRetry={onRetry} />;

  return (
    <Stack spacing={3}>
      <SectionCard sx={{ position: 'sticky', top: 80, zIndex: 1 }}>
        <Stack spacing={2}>
          <Typography variant="h6">Filters</Typography>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
            <TextField label="Sport" size="small" />
            <TextField label="Location" size="small" />
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Score range
              </Typography>
              <Slider value={[60, 95]} valueLabelDisplay="auto" />
            </Box>
          </Stack>
        </Stack>
      </SectionCard>
      <Grid container spacing={3}>
        {athletes.map((athlete) => (
          <Grid item xs={12} md={4} key={athlete.id}>
            <Card>
              <CardContent>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="subtitle1">{athlete.name}</Typography>
                    <Chip label={athlete.isVerified ? 'Verified' : 'Unverified'} color={athlete.isVerified ? 'success' : 'warning'} />
                  </Stack>
                  <ScoreRing value={86} size={80} />
                  <Typography variant="body2" color="text.secondary">
                    Top metrics: explosiveness, technique, consistency
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined">View</Button>
                    <Button variant="outlined">Shortlist</Button>
                    <Button variant="contained" disabled={!currentUser?.isVerified}>
                      Message
                    </Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
