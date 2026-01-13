import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

export default function NotFound() {
  const navigate = useNavigate();
  const { isLoading, isError, isEmpty, onRetry } = usePageState();

  if (isLoading) return <LoadingSkeletons lines={2} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="Nothing to see here"
        description="Try heading back to the dashboard."
      />
    );
  }

  return (
    <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Stack spacing={2} alignItems="center">
        <Typography variant="h4">Page not found</Typography>
        <Button variant="contained" onClick={() => navigate('/app')}>
          Go home
        </Button>
      </Stack>
    </Box>
  );
}
