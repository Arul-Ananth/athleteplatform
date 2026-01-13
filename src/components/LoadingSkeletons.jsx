import React from 'react';
import { Skeleton, Stack } from '@mui/material';

export default function LoadingSkeletons({ lines = 4 }) {
  return (
    <Stack spacing={2}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={60} />
      ))}
    </Stack>
  );
}
