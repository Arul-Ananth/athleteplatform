import React from 'react';
import { Box, LinearProgress, Stack, Typography } from '@mui/material';

export default function MetricsPanel({ metrics = [] }) {
  return (
    <Stack spacing={2}>
      {metrics.map((metric) => (
        <Box key={metric.name}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="subtitle2">{metric.name}</Typography>
            <Typography variant="caption" color="text.secondary">
              {metric.value}
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={metric.value}
            sx={{ height: 8, borderRadius: 999, mt: 0.5 }}
          />
          <Typography variant="caption" color="text.secondary">
            {metric.insight}
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}
