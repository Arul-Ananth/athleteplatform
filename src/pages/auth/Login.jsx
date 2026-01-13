import React from 'react';
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import usePageState from '../../hooks/usePageState';
import LoadingSkeletons from '../../components/LoadingSkeletons';
import ErrorState from '../../components/ErrorState';
import EmptyState from '../../components/EmptyState';

export default function Login() {
  const navigate = useNavigate();
  const { users, setCurrentUser } = useAppContext();
  const [role, setRole] = React.useState('athlete');
  const { isLoading, isError, isEmpty, onRetry } = usePageState();

  if (isLoading) return <LoadingSkeletons lines={3} />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        title="No login methods"
        description="Enable email or OTP login to continue."
      />
    );
  }

  const handleLogin = () => {
    const demoUser = users.find((user) => user.role === role) || users[0];
    setCurrentUser(demoUser);
    navigate('/app');
  };

  return (
    <Card sx={{ maxWidth: 420, mx: 'auto' }}>
      <CardContent>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Welcome back
            </Typography>
            <Typography color="text.secondary">
              Log in to continue your performance journey.
            </Typography>
          </Box>
          <TextField label="Email or phone" fullWidth />
          <TextField label="Password" type="password" fullWidth />
          <TextField
            select
            label="Demo role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            SelectProps={{ native: true }}
          >
            <option value="athlete">Athlete</option>
            <option value="coach">Coach</option>
          </TextField>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" fullWidth>
              Send OTP
            </Button>
            <Button variant="contained" fullWidth onClick={handleLogin}>
              Log in
            </Button>
          </Stack>
          <Button variant="text" onClick={() => navigate('/signup')}>
            Create an account
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
