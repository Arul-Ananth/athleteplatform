import React, { useState } from 'react';
import {
  Box,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

export default function ChatMessageBubble({ message, isOwn, onReport, reported }) {
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <Stack alignItems={isOwn ? 'flex-end' : 'flex-start'} spacing={0.5} sx={{ mb: 1 }}>
      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderRadius: 3,
          background: isOwn ? 'rgba(56,189,248,0.2)' : 'rgba(15,23,42,0.6)',
          border: '1px solid rgba(148,163,184,0.2)',
          maxWidth: '70%'
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="body2">{message.text}</Typography>
          <IconButton size="small" onClick={(event) => setAnchorEl(event.currentTarget)}>
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Stack>
        <Typography variant="caption" color="text.secondary">
          {message.createdAt}
        </Typography>
      </Box>
      {reported && <Chip size="small" label="Reported" color="warning" variant="outlined" />}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        <MenuItem
          onClick={() => {
            setAnchorEl(null);
            onReport(message);
          }}
        >
          Report message
        </MenuItem>
      </Menu>
    </Stack>
  );
}
