import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Grid, Typography } from '@mui/material';

export default function AuthLayout() {
  return (
    <Box minHeight="100vh" display="flex">
      <Grid container sx={{ flex: 1 }}>
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            p: { xs: 4, md: 8 },
            background: 'linear-gradient(135deg, rgba(14,165,233,0.15), rgba(139,92,246,0.08))',
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
              AthletePlatform
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Discover talent across any sport with AI-driven insights, verified credentials, and trusted messaging.
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Built for athletes and coaches. Verified, safe, and built for performance.
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6} sx={{ p: { xs: 3, md: 6 }, display: 'flex', alignItems: 'center' }}>
          <Box sx={{ width: '100%' }}>
            <Outlet />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
