import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function UploadDropzone({ title, subtitle, actionLabel = 'Browse files' }) {
  return (
    <Box
      sx={{
        border: '1px dashed rgba(148,163,184,0.4)',
        borderRadius: 3,
        p: 3,
        textAlign: 'center',
        background: 'rgba(15,23,42,0.4)'
      }}
    >
      <Stack spacing={1} alignItems="center">
        <CloudUploadIcon color="primary" />
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
        <Button variant="outlined" startIcon={<CloudUploadIcon />}>
          {actionLabel}
        </Button>
      </Stack>
    </Box>
  );
}
