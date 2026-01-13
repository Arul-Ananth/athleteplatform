import React from 'react';
import { Button, Card, CardContent, Chip, Stack, TextField, Typography } from '@mui/material';
import UploadDropzone from '../../components/UploadDropzone';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';

export default function AthleteCertificates() {
  const { isLoading, isError, onRetry } = usePageState();

  if (isLoading) return <LoadingSkeletons lines={4} />;
  if (isError) return <ErrorState onRetry={onRetry} />;

  return (
    <Stack spacing={3}>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h6">Upload certificates</Typography>
            <UploadDropzone
              title="Add competition certificates"
              subtitle="PDF, PNG, JPG"
              actionLabel="Select files"
            />
            <TextField label="Certificate type" fullWidth />
            <Button variant="contained">Submit for verification</Button>
            <Typography variant="body2" color="text.secondary">
              Verified documents increase coach trust and visibility.
            </Typography>
          </Stack>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6">Recent certificates</Typography>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Chip label="District Finals" color="warning" />
            <Chip label="School ID" color="success" />
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
