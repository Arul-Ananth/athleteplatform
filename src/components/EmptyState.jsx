import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <Box
      sx={{
        borderRadius: 4,
        border: '1px dashed rgba(148,163,184,0.4)',
        p: 4,
        textAlign: 'center'
      }}
    >
      <Stack spacing={2} alignItems="center">
        <EmojiEventsIcon color="primary" fontSize="large" />
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
        {actionLabel && (
          <Button variant="outlined" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </Stack>
    </Box>
  );
}
