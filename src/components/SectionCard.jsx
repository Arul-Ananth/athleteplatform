import React from 'react';
import { Card } from '@mui/material';

export default function SectionCard({ children, sx }) {
  return (
    <Card sx={{ p: 3, borderRadius: 3, ...sx }}>{children}</Card>
  );
}
