import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography
} from '@mui/material';
import UploadDropzone from '../../components/UploadDropzone';
import VerificationBadge from '../../components/VerificationBadge';
import { useAppContext } from '../../context/AppContext';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';

const steps = ['Upload ID', 'Review', 'Submit'];

export default function AthleteVerification() {
  const { currentUser, setCurrentUser } = useAppContext();
  const { isLoading, isError, onRetry } = usePageState();
  const [activeStep, setActiveStep] = React.useState(1);

  if (isLoading) return <LoadingSkeletons lines={4} />;
  if (isError) return <ErrorState onRetry={onRetry} />;

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6">Athlete Verification</Typography>
            <Typography variant="body2" color="text.secondary">
              Verification boosts your visibility on leaderboards and coach discovery.
            </Typography>
            <VerificationBadge status={currentUser?.verificationStatus} />
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            <UploadDropzone
              title="Upload school or institution ID"
              subtitle="PDF, PNG, JPG"
              actionLabel="Select document"
            />
            <Box>
              <Button
                variant="contained"
                onClick={() =>
                  setCurrentUser({
                    ...currentUser,
                    isVerified: true,
                    verificationStatus: 'Verified'
                  })
                }
              >
                Submit verification
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
