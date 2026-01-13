import React, { useMemo, useState } from 'react';
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InsightsIcon from '@mui/icons-material/Insights';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import FeedIcon from '@mui/icons-material/Feed';
import MessageIcon from '@mui/icons-material/Message';
import SchoolIcon from '@mui/icons-material/School';
import { useTheme } from '@mui/material/styles';
import { useAppContext } from '../context/AppContext';
import VerificationBadge from '../components/VerificationBadge';

const drawerWidth = 270;

export default function DashboardLayout() {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { currentUser } = useAppContext();

  const navItems = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.role === 'athlete') {
      return [
        { label: 'Dashboard', path: '/app/athlete/dashboard', icon: <DashboardIcon /> },
        { label: 'Profile', path: '/app/athlete/profile', icon: <InsightsIcon /> },
        { label: 'Upload Video', path: '/app/athlete/upload', icon: <VideoLibraryIcon /> },
        { label: 'Verification', path: '/app/athlete/verification', icon: <VerifiedUserIcon /> },
        { label: 'Daily Goals', path: '/app/athlete/goals', icon: <PlaylistAddCheckIcon /> },
        { label: 'Certificates', path: '/app/athlete/certificates', icon: <SchoolIcon /> },
        { label: 'Leaderboard', path: '/app/athlete/leaderboard', icon: <EmojiEventsIcon /> },
        { label: 'Feed', path: '/app/feed', icon: <FeedIcon /> },
        { label: 'Messages', path: '/app/messages', icon: <MessageIcon /> }
      ];
    }
    return [
      { label: 'Discover', path: '/app/coach/dashboard', icon: <DashboardIcon /> },
      { label: 'Verification', path: '/app/coach/verification', icon: <VerifiedUserIcon /> },
      { label: 'Feed', path: '/app/feed', icon: <FeedIcon /> },
      { label: 'Messages', path: '/app/messages', icon: <MessageIcon /> }
    ];
  }, [currentUser]);

  const effectiveWidth = collapsed ? 88 : drawerWidth;

  const drawer = (
    <Box sx={{ p: 2 }}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
        <Avatar sx={{ bgcolor: 'primary.main' }}>{currentUser?.name?.[0] || 'U'}</Avatar>
        {!collapsed && (
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {currentUser?.name || 'User'}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="caption" color="text.secondary">
                {currentUser?.role || 'role'}
              </Typography>
              <VerificationBadge status={currentUser?.verificationStatus} />
            </Stack>
          </Box>
        )}
      </Stack>
      <Divider sx={{ mb: 2, opacity: 0.3 }} />
      <List sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={RouterLink}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              borderRadius: 2,
              justifyContent: collapsed ? 'center' : 'flex-start'
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: collapsed ? 'auto' : 40,
                color: location.pathname === item.path ? 'primary.main' : 'inherit'
              }}
            >
              {item.icon}
            </ListItemIcon>
            {!collapsed && <ListItemText primary={item.label} />}
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Stack direction="row" spacing={2} alignItems="center">
            {isSmall ? (
              <IconButton color="inherit" onClick={() => setMobileOpen(true)}>
                <MenuIcon />
              </IconButton>
            ) : (
              <IconButton color="inherit" onClick={() => setCollapsed((prev) => !prev)}>
                <ChevronLeftIcon sx={{ transform: collapsed ? 'rotate(180deg)' : 'none' }} />
              </IconButton>
            )}
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              AthletePlatform
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <Tooltip title={currentUser?.isVerified ? 'Verified user' : 'Verification needed'}>
              <Badge color={currentUser?.isVerified ? 'success' : 'warning'} variant="dot">
                <Avatar sx={{ bgcolor: 'secondary.main' }}>{currentUser?.name?.[0]}</Avatar>
              </Badge>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>
      <Box component="nav" sx={{ width: { md: effectiveWidth }, flexShrink: { md: 0 } }}>
        {isSmall ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{ '& .MuiDrawer-paper': { width: drawerWidth } }}
          >
            {drawer}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            open
            sx={{ '& .MuiDrawer-paper': { width: effectiveWidth } }}
          >
            {drawer}
          </Drawer>
        )}
      </Box>
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, mt: 8 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
