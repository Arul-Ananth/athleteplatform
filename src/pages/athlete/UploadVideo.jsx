import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogContent,
  Grid,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography
} from '@mui/material';
import UploadDropzone from '../../components/UploadDropzone';
import ScoreRing from '../../components/ScoreRing';
import MetricsPanel from '../../components/MetricsPanel';
import SectionCard from '../../components/SectionCard';
import { generateMetrics, generateTalentScore } from '../../mock/generators';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

const processingSteps = ['Uploading', 'Analyzing', 'Scoring', 'Goals'];

export default function AthleteUploadVideo() {
  const { isLoading, isEmpty, isError, onRetry } = usePageState();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);
  const [showResult, setShowResult] = React.useState(false);
  const metrics = React.useMemo(() => generateMetrics('Performance'), []);
  const score = generateTalentScore(metrics);

  React.useEffect(() => {
    if (!openDialog) return;
    setActiveStep(0);
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= processingSteps.length - 1) {
          clearInterval(timer);
          setShowResult(true);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [openDialog]);

  if (isLoading) return <LoadingSkeletons lines={6} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="No uploads yet"
        description="Choose a video to unlock AI scoring."
        actionLabel="Upload video"
      />
    );
  }

  return (
    <Stack spacing={3}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">Upload from Gallery</Typography>
                <UploadDropzone
                  title="Drag and drop performance video"
                  subtitle="MP4, MOV up to 500MB"
                />
                <TextField label="Sport" fullWidth />
                <TextField label="Title" fullWidth />
                <TextField label="Performance date" type="date" InputLabelProps={{ shrink: true }} fullWidth />
                <Button variant="contained" onClick={() => setOpenDialog(true)}>
                  Submit video
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">Record In-App</Typography>
                <SectionCard sx={{ background: 'rgba(15,23,42,0.5)' }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Camera access required
                  </Typography>
                  <Box
                    sx={{
                      mt: 2,
                      height: 180,
                      borderRadius: 2,
                      border: '1px dashed rgba(148,163,184,0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Typography color="text.secondary">Camera preview</Typography>
                  </Box>
                  <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                    <Button variant="outlined">Request permission</Button>
                    <Button variant="contained">Start recording</Button>
                  </Stack>
                </SectionCard>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      {showResult && (
        <SectionCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <ScoreRing value={score} />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Confidence 86%
              </Typography>
            </Grid>
            <Grid item xs={12} md={8}>
              <MetricsPanel metrics={metrics} />
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="contained">Publish to Profile</Button>
                <Button variant="outlined">Submit to Leaderboard</Button>
              </Stack>
            </Grid>
          </Grid>
        </SectionCard>
      )}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogContent>
          <Stack spacing={3} sx={{ py: 2 }}>
            <Typography variant="h6">AI Processing</Typography>
            <Stepper activeStep={activeStep} alternativeLabel>
              {processingSteps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            <Typography variant="body2" color="text.secondary">
              Analyzing performance signals and generating coaching insights.
            </Typography>
            <Button variant="contained" onClick={() => setOpenDialog(false)}>
              Close
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </Stack>
  );
}
