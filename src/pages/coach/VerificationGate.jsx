import React from 'react';
import {
  Alert,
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
import { useAppContext } from '../../context/AppContext';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';

const steps = ['Identity verification', 'Institution ID', 'Federation affiliation'];

export default function CoachVerificationGate() {
  const { currentUser, setCurrentUser } = useAppContext();
  const { isLoading, isError, onRetry } = usePageState();

  if (isLoading) return <LoadingSkeletons lines={4} />;
  if (isError) return <ErrorState onRetry={onRetry} />;

  return (
    <Stack spacing={3}>
      <Alert severity="warning">
        Coach verification is mandatory to message athletes or access full discovery tools.
      </Alert>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6">Coach Verification</Typography>
            <Stepper activeStep={1} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            <UploadDropzone title="Upload identity verification" subtitle="Passport, ID card" />
            <UploadDropzone title="Upload institution ID" subtitle="School or academy letter" />
            <UploadDropzone title="Upload federation affiliation" subtitle="Membership proof" />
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
