import React from 'react';
import { Chip } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import HourglassBottomIcon from '@mui/icons-material/HourglassBottom';

const statusMap = {
  Verified: { color: 'success', icon: <VerifiedIcon sx={{ fontSize: 16 }} /> },
  Pending: { color: 'warning', icon: <HourglassBottomIcon sx={{ fontSize: 16 }} /> },
  Rejected: { color: 'error', icon: <ErrorOutlineIcon sx={{ fontSize: 16 }} /> }
};

export default function VerificationBadge({ status = 'Pending' }) {
  const config = statusMap[status] || statusMap.Pending;
  return (
    <Chip
      size="small"
      label={status}
      color={config.color}
      icon={config.icon}
      variant="outlined"
    />
  );
}
