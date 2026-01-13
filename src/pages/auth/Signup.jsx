import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SportSelector from '../../components/SportSelector';
import { useAppContext } from '../../context/AppContext';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

const steps = ['Account', 'Role', 'Basics'];

export default function Signup() {
  const navigate = useNavigate();
  const { updateSportsCatalog, setCurrentUser, sportsCatalog } = useAppContext();
  const [activeStep, setActiveStep] = React.useState(0);
  const [form, setForm] = React.useState({
    name: '',
    contact: '',
    password: '',
    role: 'athlete',
    location: '',
    sports: []
  });
  const { isLoading, isError, isEmpty, onRetry } = usePageState();

  if (isLoading) return <LoadingSkeletons lines={4} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="Signup closed"
        description="Please contact support to enable new registrations."
      />
    );
  }

  const handleNext = () => setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  const handleFinish = () => {
    updateSportsCatalog(form.sports);
    setCurrentUser({
      id: `user-${Date.now()}`,
      role: form.role,
      name: form.name || 'New User',
      location: form.location,
      sportsInterests: form.sports,
      isVerified: false,
      verificationStatus: 'Pending'
    });
    navigate(form.role === 'coach' ? '/app/coach/verification' : '/app/athlete/verification');
  };

  return (
    <Card sx={{ maxWidth: 560, mx: 'auto' }}>
      <CardContent>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Create your account
            </Typography>
            <Typography color="text.secondary">
              Set up your profile and choose your sport interests.
            </Typography>
          </Box>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          {activeStep === 0 && (
            <Stack spacing={2}>
              <TextField
                label="Full name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                fullWidth
              />
              <TextField
                label="Email or phone"
                value={form.contact}
                onChange={(event) => setForm({ ...form, contact: event.target.value })}
                fullWidth
              />
              <TextField
                label="Password"
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                fullWidth
              />
            </Stack>
          )}
          {activeStep === 1 && (
            <Grid container spacing={2}>
              {['athlete', 'coach'].map((role) => (
                <Grid item xs={12} md={6} key={role}>
                  <Card
                    onClick={() => setForm({ ...form, role })}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      border: form.role === role ? '2px solid #7dd3fc' : '1px solid transparent'
                    }}
                  >
                    <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                      {role}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {role === 'athlete'
                        ? 'Upload videos, track AI scores, and get discovered.'
                        : 'Verify your coaching credentials and discover athletes.'}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
          {activeStep === 2 && (
            <Stack spacing={2}>
              <TextField
                label="Location"
                value={form.location}
                onChange={(event) => setForm({ ...form, location: event.target.value })}
                fullWidth
              />
              <SportSelector
                value={form.sports}
                options={sportsCatalog}
                onChange={(sports) => setForm({ ...form, sports })}
                label="Sports interests"
              />
            </Stack>
          )}
          <Stack direction="row" spacing={2} justifyContent="space-between">
            <Button variant="text" disabled={activeStep === 0} onClick={handleBack}>
              Back
            </Button>
            {activeStep < steps.length - 1 ? (
              <Button variant="contained" onClick={handleNext}>
                Continue
              </Button>
            ) : (
              <Button variant="contained" onClick={handleFinish}>
                Finish setup
              </Button>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
