import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7dd3fc'
    },
    secondary: {
      main: '#f59e0b'
    },
    background: {
      default: '#0b0f1a',
      paper: '#111827'
    },
    info: {
      main: '#22d3ee'
    },
    success: {
      main: '#34d399'
    },
    error: {
      main: '#f87171'
    }
  },
  shape: {
    borderRadius: 16
  },
  typography: {
    fontFamily: '"Space Grotesk","Segoe UI",sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(17,24,39,0.7)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(148,163,184,0.15)'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: '#0f172a',
          borderRight: '1px solid rgba(148,163,184,0.15)'
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(120deg, rgba(15,23,42,0.95), rgba(30,41,59,0.85))',
          backdropFilter: 'blur(10px)'
        }
      }
    }
  }
});

export default theme;
